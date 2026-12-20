import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getMergedQuestionMap, getPhases } from "@/lib/curriculum/accessors";
import { REMEDIATED_FOUR_YEAR_TOPICS } from "@/lib/curriculum/catalog/apply";
import { CV_TEACHING } from "@/lib/curriculum/catalog/cv-teaching";
import { CV_EXAM_QUESTION_IDS, CV_LESSON_ORDER } from "@/lib/curriculum/cv-sequence";

const ABSURD =
  /no clinical correlation exists|regulation never occurs|only surgical therapy is relevant|it occurs only extracellularly|it has no regulatory inputs|it is irrelevant|feedback regulation never applies|only surgical removal|lacks clinical relevance|no regulatory feedback/i;

function lessonBody(lesson: {
  concepts: { blocks: { bodyMd?: string }[] }[];
}): string {
  return lesson.concepts
    .flatMap((concept) => concept.blocks)
    .map((block) => block.bodyMd || "")
    .join("\n");
}

describe("cardiovascular teaching sequence", () => {
  it("covers every cardiovascular catalog point", () => {
    const cvTopics = REMEDIATED_FOUR_YEAR_TOPICS.filter(
      (topic) => topic.moduleId === "mod-cv",
    );
    assert.ok(cvTopics.length >= 25);
    for (const topic of cvTopics) {
      const teaching = CV_TEACHING[topic.key];
      assert.ok(teaching, `missing teaching for ${topic.key}`);
      for (const point of topic.points) {
        assert.ok(teaching.points[point], `${topic.key} missing point: ${point}`);
        assert.ok(
          teaching.clinical[point],
          `${topic.key} missing clinical row: ${point}`,
        );
      }
      assert.ok(topic.estimatedMinutes <= 60, `${topic.key} still ${topic.estimatedMinutes} min`);
      assert.equal(
        topic.quizChoices.some((choice) => ABSURD.test(choice)),
        false,
        `${topic.key} still has an absurd distractor`,
      );
    }
  });

  it("teaches cardiovascular foundations before disease and samples the exam across the module", async () => {
    const phases = await getPhases();
    const cv = phases.flatMap((phase) => phase.modules).find((mod) => mod.id === "mod-cv");
    assert.ok(cv);
    assert.deepEqual(
      cv.lessons.map((lesson) => lesson.id),
      [...CV_LESSON_ORDER],
    );
    assert.equal(cv.lessons[0]?.id, "les-cat-y2-cv-hemodynamics");
    assert.ok(
      cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-cardiac-cycle") <
        cv.lessons.findIndex((lesson) => lesson.id === "les-cv-2"),
    );
    assert.ok(
      cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-coronary") <
        cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-ecg-intervals"),
    );
    assert.ok(
      cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-ecg-intervals") <
        cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-arrhythmia-mech"),
    );
    assert.ok(
      cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-htn-path") <
        cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-hf-mechanisms"),
    );
    assert.ok(
      cv.lessons.findIndex((lesson) => lesson.id === "les-cv-5") <
        cv.lessons.findIndex((lesson) => lesson.id === "les-cv-2"),
    );
    assert.ok(
      cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-lipids-ath") <
        cv.lessons.findIndex((lesson) => lesson.id === "les-cv-2"),
    );
    assert.ok(
      cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-path-heart-path") <
        cv.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-cv-hf-mechanisms"),
    );
    assert.equal(cv.lessons.at(-1)?.id, "les-cat-y2-cv-sports");
    assert.ok(cv.lessons.every((lesson) => lesson.estimatedMinutes <= 90));
    const totalMinutes = cv.lessons.reduce(
      (sum, lesson) => sum + lesson.estimatedMinutes,
      0,
    );
    assert.ok(totalMinutes < 2500, `module still stamped ${totalMinutes} minutes`);

    assert.deepEqual(cv.exam?.questionIds, [...CV_EXAM_QUESTION_IDS]);
    const questions = await getMergedQuestionMap();
    for (const id of CV_EXAM_QUESTION_IDS) {
      assert.ok(questions[id], `exam question missing: ${id}`);
    }

    const hemodynamics = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-cv-hemodynamics",
    );
    const hemoBody = hemodynamics ? lessonBody(hemodynamics) : "";
    assert.match(hemoBody, /Flow equals the pressure drop/);
    assert.match(hemoBody, /Cardiovascular compliance is the change in volume/);
    assert.doesNotMatch(hemoBody, /Respiratory mechanics/);
    assert.doesNotMatch(hemoBody, /Auto-PEEP/);
    assert.doesNotMatch(hemoBody, /Insult → adaptation/);
    assert.doesNotMatch(hemoBody, /Pathophysiology deep frame/);
    assert.match(hemoBody, /confirm doses, thresholds, and regimens/i);

    const hf = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-cv-hf-mechanisms",
    );
    const hfBody = hf ? lessonBody(hf) : "";
    assert.match(hfBody, /40% or less/);
    assert.match(hfBody, /41% to 49%/);
    assert.match(hfBody, /50% or more/);

    const seedHf = cv.lessons.find((lesson) => lesson.id === "les-cv-3");
    const seedHfBody = seedHf ? lessonBody(seedHf) : "";
    assert.match(seedHfBody, /ejection fraction of 40% or less/);
    assert.doesNotMatch(seedHfBody, /Acute stroke syndromes/);
    assert.doesNotMatch(seedHfBody, /OXPHOS/);

    const seedEp = cv.lessons.find((lesson) => lesson.id === "les-cv-1");
    const seedEpBody = seedEp ? lessonBody(seedEp) : "";
    assert.match(seedEpBody, /Rapid depolarization/);
    assert.doesNotMatch(seedEpBody, /Acute stroke syndromes/);
    assert.doesNotMatch(seedEpBody, /Cell and molecular biology deep frame/);

    const ph = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-cv-pulmonary-htn",
    );
    const phBody = ph ? lessonBody(ph) : "";
    assert.match(phBody, /mean pulmonary artery pressure above 20 mm Hg/);
    assert.doesNotMatch(phBody, /verify before teaching numbers/);
    assert.doesNotMatch(phBody, /Category III tracing/);
    assert.doesNotMatch(phBody, /menopause/i);
    assert.doesNotMatch(phBody, /Insult → adaptation/);
    assert.match(hemoBody, /cv-hemodynamics-ohm/);

    const heart = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-path-heart-path",
    );
    const heartBody = heart ? lessonBody(heart) : "";
    assert.match(heartBody, /Coagulative necrosis becomes visible/);

    const pregnancy = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-cv-pregnancy",
    );
    const pregnancyBody = pregnancy ? lessonBody(pregnancy) : "";
    assert.match(pregnancyBody, /Cardiac output rises substantially in pregnancy/);
    assert.match(pregnancyBody, /Eisenmenger|aortocaval|Left lateral tilt/i);

    const congenital = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-cv-congenital-leftouts",
    );
    const congenitalBody = congenital ? lessonBody(congenital) : "";
    assert.match(congenitalBody, /Eisenmenger physiology/);
    assert.doesNotMatch(pregnancyBody, /stroke-clock|Hyperacute stroke/);
    assert.doesNotMatch(heartBody, /pathophys-insult|Insult → adaptation/);

    const revascular = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-cv-revascular",
    );
    const revascularBody = revascular ? lessonBody(revascular) : "";
    assert.doesNotMatch(revascularBody, /shock-phenotypes|Shock phenotype fork/);
    assert.doesNotMatch(hfBody, /shock-phenotypes|Shock phenotype fork/);
    assert.doesNotMatch(hfBody, /Clinical threads/);
    assert.doesNotMatch(hfBody, /Explain ↑CO|Explain Chromosomal/);
    const coronary = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-cv-coronary",
    );
    const coronaryBody = coronary ? lessonBody(coronary) : "";
    assert.match(coronaryBody, /Anterior ST elevation points to the left anterior descending/);
    assert.doesNotMatch(coronaryBody, /inflammation-patterns/);
    const calcify = (await getPhases())
      .flatMap((phase) => phase.modules)
      .find((mod) => mod.id === "mod-cell-mol")
      ?.lessons.find((lesson) => lesson.id === "les-cat-y1-cell-calcify");
    const calcifyBody = calcify ? lessonBody(calcify) : "";
    assert.doesNotMatch(calcifyBody, /inflammation-patterns|Inflammation and necrosis patterns/);

    const venous = cv.lessons.find((lesson) => lesson.id === "les-cat-y2-cv-venous");
    const venousBody = venous ? lessonBody(venous) : "";
    assert.match(venousBody, /Virchow|stasis, endothelial injury/i);
    assert.doesNotMatch(venousBody, /coagulation-fork|Primary vs secondary hemostasis/);

    const shock = cv.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-cv-shock-micro",
    );
    const shockBody = shock ? lessonBody(shock) : "";
    assert.match(shockBody, /shock-phenotypes/);

    const valves = cv.lessons.find((lesson) => lesson.id === "les-cv-6");
    const valvesBody = valves ? lessonBody(valves) : "";
    assert.match(valvesBody, /74-year-old/);
    assert.doesNotMatch(valvesBody, /Which valve lesion and what hemodynamic story/);
    assert.match(valvesBody, /carotid upstroke is delayed/);

    const pregnancyObjectives = pregnancy ? lessonBody(pregnancy) : "";
    assert.doesNotMatch(pregnancyObjectives, /Explain ↑CO/);
    assert.match(pregnancyObjectives, /Cardiac output rises/);

    for (const id of [
      "qq-cat-y2-cv-lipids-ath",
      "qq-cat-y2-cv-hf-mechanisms",
      "qq-cat-y2-cv-congenital-leftouts",
      "qq-cat-y2-cv-devices",
      "qq-cat-y2-cv-pregnancy",
    ]) {
      assert.ok(
        (cv.exam?.questionIds as string[] | undefined)?.includes(id),
        `exam missing ${id}`,
      );
    }

    const hfQuestion = questions["qq-cat-y2-cv-hf-mechanisms"];
    const hfCorrect = hfQuestion.choices.find(
      (choice) => choice.id === hfQuestion.correctChoiceId,
    );
    assert.equal(hfCorrect?.text, "40% or less");

    const phQuestion = questions["qq-cat-y2-cv-pulmonary-htn"];
    const phCorrect = phQuestion.choices.find(
      (choice) => choice.id === phQuestion.correctChoiceId,
    );
    assert.equal(phCorrect?.text, "Above 20 mm Hg at rest");
  });
});
