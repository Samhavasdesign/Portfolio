/**
 * Content that isn't ready yet (the two Waterworks case studies) shows as
 * placeholders while building and on preview links. It is always left out of
 * the live site.
 */
export const showPlaceholders = process.env.VERCEL_ENV !== "production";
