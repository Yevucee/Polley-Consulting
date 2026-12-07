export const assetBase = "";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://polleyconsulting.com";

export const brand = {
  wordmark: `${assetBase}/brand/polley-consulting-o1.svg`,
  wordmarkReversed: `${assetBase}/brand/polley-consulting-o1-reversed.svg`,
  favicon: `${assetBase}/brand/favicon.svg`,
  favicon32: `${assetBase}/brand/favicon-32x32.png`,
  appleTouchIcon: `${assetBase}/brand/apple-touch-icon.png`,
} as const;

export type BrandAssets = typeof brand;
