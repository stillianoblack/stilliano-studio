/**
 * Publication switches. The case-study source stays in the repo.
 * U.S. Bank portfolio imagery is cleared for public use and remains published.
 * Set foxOne to true and remove the /work/streaming-experience redirects to publish it again.
 * Platform Experiences stays in selected-work data and can be shown again from the Portfolio grid.
 */
export const projectVisibility = {
  foxOne: false,
  usBank: true,
  platformExperiences: false,
} as const;
