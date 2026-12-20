import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getMergedQuestionMap,
  getObjectivesForLesson,
  getPhases,
} from "@/lib/curriculum/accessors";
import { REMEDIATED_FOUR_YEAR_TOPICS } from "@/lib/curriculum/catalog/apply";
import { PULM_TEACHING } from "@/lib/curriculum/catalog/pulm-teaching";
import { PULM_EXAM_QUESTION_IDS, PULM_LESSON_ORDER } from "@/lib/curriculum/pulm-sequence";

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

describe("respiratory teaching sequence", () => {
  it("covers every respiratory catalog point", () => {
    const pulmTopics = REMEDIATED_FOUR_YEAR_TOPICS.filter(
      (topic) => topic.moduleId === "mod-pulm",
    );
    assert.ok(pulmTopics.length >= 26);
    for (const topic of pulmTopics) {
      const teaching = PULM_TEACHING[topic.key];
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

  it("teaches respiratory foundations before disease and samples the exam across the module", async () => {
    const phases = await getPhases();
    const pulm = phases.flatMap((phase) => phase.modules).find((mod) => mod.id === "mod-pulm");
    assert.ok(pulm);
    assert.deepEqual(
      pulm.lessons.map((lesson) => lesson.id),
      [...PULM_LESSON_ORDER],
    );
    assert.equal(pulm.lessons[0]?.id, "les-cat-y2-pulm-mech-ventil");
    assert.ok(
      pulm.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-pulm-control-breath") <
        pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-1"),
    );
    assert.ok(
      pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-1") <
        pulm.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-pulm-gas-exchange"),
    );
    assert.ok(
      pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-6") <
        pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-2"),
    );
    assert.ok(
      pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-2") <
        pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-5"),
    );
    assert.ok(
      pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-5") <
        pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-3"),
    );
    assert.ok(
      pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-3") <
        pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-4"),
    );
    assert.ok(
      pulm.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-pulm-ards-path") <
        pulm.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-pulm-ventilator-phys"),
    );
    assert.ok(
      pulm.lessons.findIndex((lesson) => lesson.id === "les-pulm-7") <
        pulm.lessons.findIndex((lesson) => lesson.id === "les-cat-y2-pulm-pleural-path"),
    );
    assert.equal(pulm.lessons.at(-1)?.id, "les-cat-y2-path-lung-path");
    assert.ok(pulm.lessons.every((lesson) => lesson.estimatedMinutes <= 90));
    const totalMinutes = pulm.lessons.reduce(
      (sum, lesson) => sum + lesson.estimatedMinutes,
      0,
    );
    assert.ok(totalMinutes < 2500, `module still stamped ${totalMinutes} minutes`);
    assert.equal(pulm.exam?.passThreshold, 0.7);
    assert.ok(pulm.lessons.every((lesson) => lesson.quizPassThreshold === 0.8));

    assert.deepEqual(pulm.exam?.questionIds, [...PULM_EXAM_QUESTION_IDS]);
    const questions = await getMergedQuestionMap();
    for (const id of PULM_EXAM_QUESTION_IDS) {
      assert.ok(questions[id], `exam question missing: ${id}`);
    }

    const mechanics = pulm.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-pulm-mech-ventil",
    );
    const mechanicsBody = mechanics ? lessonBody(mechanics) : "";
    assert.match(mechanicsBody, /Elastic recoil is the lung/);
    assert.match(mechanicsBody, /time constant is resistance times compliance/);
    assert.match(
      mechanicsBody,
      /In obstruction the time constant is long, the region empties slowly, and a short expiratory time leaves gas behind/,
    );
    assert.doesNotMatch(
      mechanicsBody,
      /creates auto-PEEP\. The mechanism is: In a stiff lung/,
    );
    assert.doesNotMatch(mechanicsBody, /Insult → adaptation/);
    assert.doesNotMatch(mechanicsBody, /pathophys-insult/);
    assert.doesNotMatch(mechanicsBody, /Clinical threads/);
    assert.match(mechanicsBody, /confirm doses, thresholds, and regimens|Verify doses and guidelines/i);

    const vq = pulm.lessons.find((lesson) => lesson.id === "les-pulm-1");
    const vqBody = vq ? lessonBody(vq) : "";
    assert.match(vqBody, /A-a gradient/);
    assert.match(vqBody, /true shunt/);
    assert.doesNotMatch(vqBody, /mismatch repair/);
    assert.doesNotMatch(vqBody, /DNA repair/);
    assert.doesNotMatch(vqBody, /Cell and molecular biology deep frame/);

    const peSeed = pulm.lessons.find((lesson) => lesson.id === "les-pulm-3");
    const peSeedBody = peSeed ? lessonBody(peSeed) : "";
    assert.match(peSeedBody, /high-risk PE/i);
    assert.match(peSeedBody, /obstructive shock/);
    assert.doesNotMatch(peSeedBody, /PE until the workup says otherwise/);

    const ardsSeed = pulm.lessons.find((lesson) => lesson.id === "les-pulm-4");
    const ardsSeedBody = ardsSeed ? lessonBody(ardsSeed) : "";
    assert.match(ardsSeedBody, /at least 5 cm H2O of PEEP/);
    assert.match(ardsSeedBody, /Confirm the current definition/);

    const abg = pulm.lessons.find((lesson) => lesson.id === "les-pulm-6");
    const abgBody = abg ? lessonBody(abg) : "";
    assert.match(abgBody, /Winter/);
    assert.match(abgBody, /acute respiratory acidosis/);

    const pleural = pulm.lessons.find((lesson) => lesson.id === "les-pulm-7");
    const pleuralBody = pleural ? lessonBody(pleural) : "";
    assert.match(pleuralBody, /any one criterion is met/);
    assert.doesNotMatch(pleuralBody, /Frank–Starling curve turns extra volume/);
    assert.doesNotMatch(pleuralBody, /Frank-Starling/);

    const altitude = pulm.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-pulm-alt",
    );
    const altitudeBody = altitude ? lessonBody(altitude) : "";
    assert.match(altitudeBody, /hypoxic ventilatory response/i);
    assert.doesNotMatch(altitudeBody, /Liberation begins the day of intubation/);
    assert.doesNotMatch(altitudeBody, /Mechanical ventilation & liberation/);

    const lungPath = pulm.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-path-lung-path",
    );
    const lungPathBody = lungPath ? lessonBody(lungPath) : "";
    assert.match(lungPathBody, /hyaline membranes/i);
    assert.doesNotMatch(lungPathBody, /Insult → adaptation/);

    for (const lessonId of [
      "les-pulm-1",
      "les-pulm-2",
      "les-pulm-3",
      "les-pulm-4",
      "les-pulm-5",
      "les-pulm-6",
      "les-pulm-7",
    ]) {
      const objectives = getObjectivesForLesson(lessonId);
      assert.ok(objectives.length >= 3, `${lessonId} has ${objectives.length} objectives`);
      for (const objective of objectives) {
        assert.doesNotMatch(objective.statement, /^Explain: /);
        assert.doesNotMatch(
          objective.statement,
          /Predict one clinical consequence when the core pathway/,
        );
      }
    }

    const light = questions["qq-pulm-7"];
    const lightCorrect = light.choices.find(
      (choice) => choice.id === light.correctChoiceId,
    );
    assert.match(light.stem, /0\.62/);
    assert.equal(lightCorrect?.text, "Exudate, because any one Light criterion is enough");

    const berlin = questions["qq-pulm-4"];
    assert.match(berlin.stem, /PEEP of 8/);
    assert.match(berlin.stem, /PaO2\/FiO2 of 180/);

    const altitudeObjective = getObjectivesForLesson("les-cat-y2-pulm-alt").find((objective) =>
      objective.statement.includes("acute respiratory alkalosis"),
    );
    assert.match(
      altitudeObjective?.statement ?? "",
      /acute respiratory alkalosis/,
    );
    assert.doesNotMatch(
      altitudeObjective?.statement ?? "",
      /chronic respiratory alkalosis with renal compensation/,
    );

    const shuntObjective = getObjectivesForLesson("les-cat-y2-pulm-gas-exchange").find((objective) =>
      objective.statement.includes("barely moves on high inspired oxygen") ||
      objective.statement.includes("Shunt hypoxemia"),
    );
    assert.match(shuntObjective?.statement ?? "", /never meets alveolar gas|shunt/i);

    const wintersObjective = getObjectivesForLesson("les-cat-y2-pulm-abg-advanced").find((objective) =>
      objective.statement.includes("Winters"),
    );
    assert.match(wintersObjective?.statement ?? "", /not compensating enough|inadequate/);
    assert.doesNotMatch(wintersObjective?.statement ?? "", /concurrent respiratory alkalosis/);

    const ardsQuestion = questions["qq-cat-y2-pulm-ards-path"];
    const ardsCorrect = ardsQuestion.choices.find(
      (choice) => choice.id === ardsQuestion.correctChoiceId,
    );
    assert.match(ardsCorrect?.text ?? "", /Edema, surfactant dysfunction/);

    const peQuestion = questions["qq-cat-y2-pulm-pe-path"];
    const peCorrect = peQuestion.choices.find(
      (choice) => choice.id === peQuestion.correctChoiceId,
    );
    assert.match(peCorrect?.text ?? "", /right-ventricular pressure overload/);

    const pleuralTopic = pulm.lessons.find(
      (lesson) => lesson.id === "les-cat-y2-pulm-pleural-path",
    );
    const pleuralTopicBody = pleuralTopic ? lessonBody(pleuralTopic) : "";
    assert.match(pleuralTopicBody, /any one is met/);
    assert.match(pleuralTopicBody, /not the cardiac Frank–Starling curve/);
    assert.doesNotMatch(pleuralTopicBody, /Stroke volume rises with preload/);
  });
});
