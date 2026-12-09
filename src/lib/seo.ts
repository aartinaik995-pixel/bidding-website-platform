// Shared SEO helpers. Canonical URLs always point at the production address,
// so each page has one preferred URL in search results and link previews.
import { formatMoney, PLATFORM } from "@/lib/platform";

export const SITE_URL = "https://bidding-website-platform.netlify.app";

export function canonicalUrl(path: string) {
  return `${SITE_URL}${path}`;
}

type PageHeadInput = { title: string; description: string; path: string };

/** Title, meta description, canonical link, and Open Graph and Twitter tags. */
export function pageHead({ title, description, path }: PageHeadInput) {
  const url = canonicalUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "BidMySite" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "BidMySite",
  url: SITE_URL,
  description: `A public website leaderboard. Rankings use verified paid bids, with a ${formatMoney(PLATFORM.minBidCents)} minimum bid and a ${PLATFORM.platformFeeBps / 100}% platform fee.`,
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BidMySite",
  url: SITE_URL,
};
