import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandLockup } from "@/components/shared/brand-lockup";
import { Mascot } from "@/components/shared/mascot";
import { SiteFooter } from "@/components/shared/site-footer";
import { getPhases } from "@/lib/curriculum/accessors";
import { moduleDescription } from "@/lib/copy/student";
import { STUDENT_COPY } from "@/lib/copy/student";

export default async function HomePage() {
  const phases = await getPhases();
  const firstPhase = phases[0];
  const firstModule = firstPhase?.modules[0];
  const previewHref = firstModule ? `/modules/${firstModule.id}` : "/modules";
  const firstModuleTitle = firstModule?.title ?? "the first curriculum module";
  const firstModuleBlurb = firstModule
    ? moduleDescription(firstModule.id, firstModule.description)
    : "Start with foundational cell and molecular concepts when the catalog is available.";

  return (
    <div className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <header className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <BrandLockup size="sm" />
          <div className="flex items-center gap-3 text-sm">
            <Link
              href="/login"
              className="inline-flex min-h-11 items-center text-[var(--foreground)] underline-offset-2 hover:underline"
            >
              Log in
            </Link>
            <Button asChild size="sm" className="min-h-11 px-4">
              <Link href="/signup">Create account</Link>
            </Button>
          </div>
        </div>
      </header>

      <p
        className="border-b border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-center text-xs leading-5 text-[var(--foreground)] sm:text-sm"
        role="note"
      >
        For education, not medical advice. Not an accredited degree program.
      </p>

      <main id="main-content" tabIndex={-1} className="outline-none">
      <section className="relative overflow-hidden" aria-labelledby="landing-hero-title">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, var(--hero-a) 0%, var(--hero-b) 55%, #0f766e 100%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 text-white sm:px-6 md:grid-cols-[minmax(0,1fr)_240px] md:py-20 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] text-white">
            Online MD
          </p>
          <h1
            id="landing-hero-title"
            className="max-w-3xl font-[family-name:var(--font-display)] text-4xl leading-tight md:text-5xl lg:text-6xl"
          >
            A structured medical curriculum you can study at your own pace.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/95 md:text-lg">
            <strong className="font-semibold text-white">What this is:</strong>{" "}
            lessons, quizzes, and practice banks organized like a medical-school
            path—from basic science through organ systems to core clinical
            rotations.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/95 md:text-lg">
            <strong className="font-semibold text-white">Who it’s for:</strong>{" "}
            medical students, trainees, and independent learners who want a
            learn-first study sequence (not a substitute for supervised clinical
            training).
          </p>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/95 md:text-lg">
            <strong className="font-semibold text-white">
              What you’ll learn first:
            </strong>{" "}
            {firstModuleTitle}. {firstModuleBlurb}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/90 md:text-base">
            <strong className="font-semibold text-white">
              Medical review / who runs this:
            </strong>{" "}
            Content uses an in-app faculty review workflow; many items still
            await human medical approval. Organization leadership is not
            published yet—see our{" "}
            <Link
              href="/editorial-policy"
              className="underline decoration-white/70 underline-offset-2 hover:decoration-white"
            >
              editorial &amp; medical review policy
            </Link>
            .
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              asChild
              size="lg"
              className="min-h-11 bg-white text-[var(--hero-a)] hover:bg-white/90 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-a)]"
            >
              <Link href={previewHref}>Preview first module</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-h-11 border-white/70 bg-transparent text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--hero-b)]"
            >
              <Link href="/signup">Create account to track progress</Link>
            </Button>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/90">
            <strong className="font-semibold text-white">Preview</strong> opens{" "}
            {firstModule ? (
              <>
                <span className="text-white">{firstModuleTitle}</span> without
                requiring an account.
              </>
            ) : (
              <>the module catalog without requiring an account.</>
            )}{" "}
            <strong className="font-semibold text-white">Create account</strong>{" "}
            stores a practice profile so progress can persist in this
            environment. Demo mode is not a production medical record—see{" "}
            <Link
              href="/privacy"
              className="underline decoration-white/70 underline-offset-2 hover:decoration-white"
            >
              Privacy
            </Link>{" "}
            and{" "}
            <Link
              href="/terms"
              className="underline decoration-white/70 underline-offset-2 hover:decoration-white"
            >
              Terms
            </Link>
            .
          </p>
          </div>
          <Mascot
            priority
            className="order-first mx-auto h-52 w-auto drop-shadow-md md:order-none md:h-72 lg:h-80"
          />
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
        aria-labelledby="landing-organize-title"
      >
        <h2
          id="landing-organize-title"
          className="font-[family-name:var(--font-display)] text-3xl tracking-tight"
        >
          How the program is organized
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          {STUDENT_COPY.learnFirstPracticeSecond} Complete lessons and checks
          before question banks unlock for that part of the curriculum.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-[var(--brand-strong)]">
              Preclinical foundations
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Cell/molecular science, biochemistry, anatomy, immunology,
              pharmacology, and related foundations.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[var(--brand-strong)]">
              Organ systems
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Cardiovascular, respiratory, renal, GI, endocrine, neurologic,
              hematologic, and other system blocks.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[var(--brand-strong)]">
              Clinical rotations
            </h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Internal Medicine, Surgery, Pediatrics, OB/GYN, Psychiatry, and
              Family Medicine pathways.
            </p>
          </div>
        </div>
      </section>

      <section
        className="border-t border-[var(--border)] bg-[var(--surface)]"
        aria-labelledby="landing-review-title"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2
            id="landing-review-title"
            className="font-[family-name:var(--font-display)] text-3xl tracking-tight"
          >
            How content is reviewed
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
            Online MD includes a faculty medical-review queue and labels
            unverified citations for follow-up. Automated audits can flag risky
            wording; they do not replace a qualified human reviewer. Named
            medical editors and organizational sponsors are{" "}
            <strong className="font-medium text-[var(--foreground)]">
              not listed yet
            </strong>
            .
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="secondary" className="min-h-11">
              <Link href="/editorial-policy">Read review policy</Link>
            </Button>
            <Button asChild className="min-h-11">
              <Link href={previewHref}>Preview first module</Link>
            </Button>
          </div>
        </div>
      </section>
      </main>

      <SiteFooter />
    </div>
  );
}
