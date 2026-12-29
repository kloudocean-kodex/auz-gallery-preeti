export function isProductionBuild(): boolean {
  const branch = process.env.CF_PAGES_BRANCH;
  if (branch && branch !== 'main') return false;
  return process.env.PUBLIC_SITE_ENV === 'production';
}

export function robotsContent(isProduction: boolean, is404 = false): string {
  if (is404 || !isProduction) return 'noindex, nofollow';
  return 'index, follow';
}

export const analyticsEnabled = Boolean(
  isProductionBuild() && process.env.PUBLIC_GA4_ID,
);
