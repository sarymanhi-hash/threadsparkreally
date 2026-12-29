const COHORT_TOTAL_SPOTS = 30;
const PRIMARY_CONTACT_EMAIL = "dlaws@threadspark.site";

export const SITE_CONFIG = {
  name: "Threadspark",
  tagline: "A story bible that builds itself and checks your continuity.",
  description:
    "Threadspark builds a story bible from your manuscripts and flags continuity errors: healed injuries, vanished items, secrets a character shouldn't know yet.",
  companyDomain: "threadspark.site",
  companyType: "Self-funded / Bootstrapped (No outside investors or accelerators)",
  foundedDate: "July 2025",
  foundedYear: 2025,
  location: "Sacramento, California, United States",
  contactEmail: PRIMARY_CONTACT_EMAIL,
  deletionWindow: "within 48 hours of your request",
  companyIdentity:
    `Threadspark is an independent, self-funded software business founded in July 2025 and run by Dominique Laws, a sole proprietor in Sacramento, California. Contact: ${PRIMARY_CONTACT_EMAIL}.`,
  founder: {
    name: "Dominique Laws",
    role: "Solo Founder & Engineer",
    bio: "Software engineer in Sacramento, California and lifelong reader of long fantasy and science fiction series.",
    linkedIn: "",
  },

  // Design Partner Program Status (Single source of truth)
  designPartnerCohort: {
    totalSpots: COHORT_TOTAL_SPOTS,
    spotsTaken: 14 as number | null,
    importedCount: 14,
    statusAsOf: "December 14, 2026",
    replyWindow: "2 business days",
    pricingNote: "Free During Program • Concierge Onboarding",
  },

  // Business Model & Pricing (derived from totalSpots)
  businessModel:
    `Threadspark is free during the ${COHORT_TOTAL_SPOTS}-author design partner program. Afterwards I plan to offer a monthly subscription with a free trial on one book. I will announce prices at least 30 days before the program ends.`,

  // Benchmark results
  benchmarkComparison: {
    threadsparkDetected: "19 of 20",
    threadsparkFalseAlarms: "1 false alarm",
    threadsparkMissed: "1 missed",
    testDate: "October 2026",
    corpus: "Arthur Conan Doyle's The Sign of the Four (43,400 words)",
  },

  // Exact definition of deterministic
  deterministicDefinition:
    "Language models read your manuscripts and propose a story bible. You confirm it. From then on, fixed rules check your chapters against the confirmed record, so the same record always produces the same flags.",

  // Sample manuscript preloaded in the prototype
  demoManuscript: {
    title: "The Glass Meridian",
    genre: "Political Fantasy",
    wordCount: "36,420",
    chapters: 8,
    characters: 8,
    events: 24,
  },
  demoStats: {
    words: 36420,
    chapters: 8,
    characters: 8,
    events: 24,
  },

  // Preliminary internal sanity check on Arthur Conan Doyle's "The Sign of the Four" (43,400 words)
  benchmark: {
    bookTitle: "The Sign of the Four",
    corpus: "The Sign of the Four",
    author: "Arthur Conan Doyle",
    wordCount: "43,400",
    words: 43400,
    seededErrors: 20,
    categories: [
      "Injuries that heal without explanation",
      "Secrets a character shouldn't know yet",
      "Items that vanish or reappear",
      "Timeline slips",
    ],
    threadsparkDetected: 19,
    threadsparkFalseAlarms: 1,
    threadsparkMissed: 1,
    testDate: "October 2026",
  },
};

export function getCohortLabel(): string {
  const { spotsTaken, totalSpots } = SITE_CONFIG.designPartnerCohort;
  if (typeof spotsTaken === "number" && spotsTaken > 0) {
    return `${spotsTaken} of ${totalSpots} joined`;
  }
  return `Up to ${totalSpots} design partners`;
}

export function getCohortStatusBadge(): string {
  const { spotsTaken, totalSpots } = SITE_CONFIG.designPartnerCohort;
  if (typeof spotsTaken === "number" && spotsTaken > 0) {
    return `${spotsTaken} authors have joined so far, out of ${totalSpots}`;
  }
  return `Up to ${totalSpots} design partners`;
}

export function getCohortStatusText(): string {
  const { spotsTaken, totalSpots, replyWindow } = SITE_CONFIG.designPartnerCohort;
  if (typeof spotsTaken === "number" && spotsTaken > 0) {
    return `${spotsTaken} authors have joined so far, out of ${totalSpots}. I reply within ${replyWindow}.`;
  }
  return `Up to ${totalSpots} design partners. I reply within ${replyWindow}.`;
}
