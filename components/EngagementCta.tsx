"use client";

import Link from "next/link";
import { ArrowRight, Palette } from "lucide-react";

/**
 * Fire a GA4 event through the gtag instance loaded in app/layout.tsx.
 * No-ops safely when analytics is blocked or not yet loaded.
 */
export function trackEvent(
  name: string,
  params: Record<string, string | undefined> = {}
) {
  if (typeof window === "undefined") return;
  const gtag = (window as any).gtag;
  if (typeof gtag === "function") {
    gtag("event", name, params);
  }
}

const CARE_SLUGS = [
  "ring-around-the-collar",
  "yellow-underarm-stains",
  "how-to-wash-a-dress-shirt",
  "coffee-stains-white-shirt",
  "red-wine-stains-shirt",
  "how-to-iron-a-dress-shirt",
];

const FIT_SLUGS = [
  "untuckit-shirts-sizing-and-fit-guide",
  "how-a-dress-shirt-should-fit-guide",
  "mens-shirt-collar-types-guide",
  "button-up-vs-button-down-shirt",
  "poplin-vs-twill-vs-oxford-shirt-fabrics",
  "best-white-dress-shirts-for-men",
  "white-button-down-shirts-for-men",
];

function ctaCopy(slug?: string): { heading: string; body: string } {
  // Pants-first guides (e.g. what-color-shirt-goes-with-brown-pants):
  // the reader already has the pants, so don't ask which pants to wear.
  if (
    slug &&
    (slug.includes("shirt-goes-with-") ||
      slug.includes("dress-pants") ||
      slug.includes("linen-pants") ||
      slug.includes("chinos"))
  ) {
    return {
      heading: "Matching a different pants colour?",
      body: "Pick any pants colour in our free Colour Matcher and see the shirt colours that work with it, plus shoe pairings — in seconds.",
    };
  }
  if (slug && CARE_SLUGS.includes(slug)) {
    return {
      heading: "Shirt sorted? Now match it.",
      body: "Once your shirt is clean and pressed, pair it with the right pants colour in seconds with our free Colour Matcher.",
    };
  }
  if (slug && FIT_SLUGS.includes(slug)) {
    return {
      heading: "Fit nailed? Now get the colours right.",
      body: "Use our free Colour Matcher to pair your shirt with pants colours that work — no guesswork.",
    };
  }
  return {
    heading: "Not sure which pants to wear with it?",
    body: "Try our free Colour Matcher: pick a pants colour and see the shirt colours that work with it, plus shoe pairings.",
  };
}

const SWATCHES = ["#1e3a5f", "#ffffff", "#87a8c8", "#6b7c5e", "#c8b393", "#3b3b3b"];

/**
 * Inline Colour Matcher prompt shown inside articles (after the intro).
 * Designed to match the site's navy/slate editorial style without
 * interrupting reading: one block, no popup, no layout shift.
 */
export function ColourMatcherCta({
  slug,
  placement = "article_intro",
}: {
  slug?: string;
  placement?: string;
}) {
  const { heading, body } = ctaCopy(slug);
  return (
    <aside className="not-prose my-8 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 text-white shadow-md sm:p-7">
      <div className="flex flex-wrap items-center gap-2" aria-hidden="true">
        {SWATCHES.map((hex) => (
          <span
            key={hex}
            className="h-5 w-5 rounded-full border border-white/40"
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
      <h2 className="mt-4 text-xl font-bold tracking-tight sm:text-2xl">
        {heading}
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200">
        {body}
      </p>
      <Link
        href="/color-matcher"
        onClick={() =>
          trackEvent("color_matcher_cta_click", {
            source_slug: slug,
            placement,
          })
        }
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
      >
        <Palette className="h-4 w-4" aria-hidden="true" />
        Open the free Colour Matcher
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </aside>
  );
}

/**
 * Article-end "next guide" card with click tracking, used by the
 * related-guides block in the article template.
 */
export function NextGuideCard({
  href,
  title,
  description,
  readTime,
  sourceSlug,
}: {
  href: string;
  title: string;
  description?: string;
  readTime?: string;
  sourceSlug?: string;
}) {
  return (
    <Link
      href={href}
      onClick={() =>
        trackEvent("next_guide_click", {
          source_slug: sourceSlug,
          destination: href,
        })
      }
      className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
    >
      <span className="text-base font-bold leading-snug text-slate-900 group-hover:text-blue-800">
        {title}
      </span>
      {description && (
        <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {description}
        </span>
      )}
      <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-blue-700">
        Read next
        {readTime ? (
          <span className="font-normal text-slate-500">· {readTime}</span>
        ) : null}
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
