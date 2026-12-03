/**
 * Student-facing legal / trust copy.
 * Placeholders are labeled honestly — do not invent accreditation or reviewers.
 */

export const LEGAL_COPY = {
  placeholderBanner:
    "Draft placeholder — not formal legal advice. Replace with counsel-reviewed copy before production launch.",
  privacyTitle: "Privacy",
  termsTitle: "Terms of use",
  contactTitle: "Contact",
  aboutTitle: "About Online MD",
  signupDisclosure:
    "By creating an account you agree to our Terms and acknowledge the Privacy notice. In demo mode, progress may be stored locally or in-memory on the server for this environment—not as a production medical record system.",
  /** Internal product-exploration chrome (role switcher). Not for public learners. */
  demoChromeNote:
    "Demo controls let you preview student, faculty, and admin views. They are for product exploration only.",
  /** Public-preview framing for learner catalog surfaces. */
  previewModeLabel: "Preview mode",
  previewModeTitle: "Preview mode — progress is not saved",
  previewModeBody:
    "Explore the curriculum without a durable account. Activity here may be held temporarily in this environment (disk, /tmp, or memory) and can reset without notice. Create an account for a practice profile in this environment—not a production medical record. Role-switcher demo controls are not part of this preview.",
  /** Shown next to resume/start CTAs on preview surfaces. */
  previewResumeNote:
    "You can keep exploring from this point. Preview progress may reset and is not a saved account.",
  previewModeCta: "Create an account",
  educationDisclaimer:
    "For education, not medical advice. Not a medical device and not an accredited degree program.",
  /**
   * Catalog / dashboard trust strip — only statements backed by repo copy.
   * Placeholders must stay labeled until real values are supplied.
   */
  trustCurriculumWho:
    "Built as an independent educational curriculum product (organization and author names not published yet).",
  trustReviewHow:
    "Faculty tools include a medical content review queue; many lessons still await human approval. Automated audits are not medical sign-off.",
  // TODO: Replace with a real catalog-wide last-updated date when publish metadata exists.
  trustLastUpdated: "Last updated: TBD",
  // TODO: Replace with a real last-reviewed date when medical review publish metadata exists.
  trustLastReviewed: "Last reviewed: TBD",
  // TODO: Replace with a real author / medical editor name when ready to publish.
  trustAuthor: "Author: TBD",
  // TODO: Replace with a real medical reviewer name when medical review publish metadata exists.
  trustMedicalReviewer: "Medical reviewer: TBD",
  // TODO: Replace with a real organization / publisher name when ready to publish.
  trustOrganization: "Organization: TBD",
  // TODO: Replace with the real operating organization or product owner name.
  trustOperator: "Operator: TBD",
} as const;
