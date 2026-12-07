import type { BrandAssets } from "./siteAssets";

type BrandLogoProps = {
  brand: BrandAssets;
  reversed?: boolean;
  className?: string;
  href?: string;
};

export default function BrandLogo({
  brand,
  reversed = false,
  className,
  href = "#top",
}: BrandLogoProps) {
  const wordmark = reversed ? brand.wordmarkReversed : brand.wordmark;

  return (
    <a
      className={`brandLogo${className ? ` ${className}` : ""}`}
      href={href}
      aria-label="Polley Consulting"
    >
      <img
        className="brandLogoWordmark"
        src={wordmark}
        alt=""
        width={620}
        height={170}
      />
    </a>
  );
}
