/**
 * Unfinished content shows on localhost and on Vercel preview deployments,
 * and is left out of the live (production) site.
 */
export const showDrafts = process.env.VERCEL_ENV !== "production";
