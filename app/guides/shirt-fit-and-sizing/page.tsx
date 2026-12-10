import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Shirt Fit & Sizing Guides: Fit, Collars & Size Calculator",
  description:
    "Find the right dress shirt fit, collar and size. Guides to fit checks, collar types, Cuban collars, Untuckit sizing, plus a free shirt size calculator.",
  alternates: {
    canonical: "https://shirtsmeer.com/guides/shirt-fit-and-sizing",
  },
};

const GUIDES = [
  {
    href: "/blog/how-a-dress-shirt-should-fit-guide",
    title: "How Should a Dress Shirt Fit?",
    description:
      "The five fit checkpoints: the two-finger collar rule, shoulder seam placement, sleeve length at the wrist bone, and a clean torso without pulling.",
  },
  {
    href: "/blog/mens-shirt-collar-types-guide",
    title: "Men's Shirt Collar Types: 10 Styles Explained",
    description:
      "Spread, point, button-down, cutaway and Cuban collars explained, with advice on matching each style to your face shape, tie knots and suits.",
  },
  {
    href: "/blog/untuckit-shirts-sizing-and-fit-guide",
    title: "Do Untuckit Shirts Run Small? Sizing Guide",
    description:
      "Untuckit shirts fit smaller than traditional brands. Compare Regular, Slim, Relaxed and Tall fits, check the size chart, and learn when to size up.",
  },
  {
    href: "/blog/how-to-style-cuban-camp-collar-shirts",
    title: "How to Wear a Cuban Collar (Camp Collar) Shirt",
    description:
      "How to style open notch lapels with pleated trousers, linen shorts and loafers, plus summer layering ideas for camp collar shirts.",
  },
  {
    href: "/shirt-size-calculator",
    title: "Shirt Size Calculator",
    description:
      "Enter your neck, sleeve and chest measurements in inches or centimetres and get your US and EU dress shirt size instantly.",
  },
];

export default function ShirtFitAndSizingPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://shirtsmeer.com" },
          { name: "Shirt Fit & Sizing", url: "https://shirtsmeer.com/guides/shirt-fit-and-sizing" },
        ]}
      />

      <header className="border-b border-slate-200 pb-8 mb-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Shirt Fit &amp; Sizing Guides
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-4 max-w-3xl">
          Fit is what makes a shirt look expensive or cheap. Start with the fit checkpoints, pick a
          collar that suits you, check brand sizing before you order, and use the calculator to turn
          your measurements into a size.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {GUIDES.map((guide) => (
          <article
            key={guide.href}
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm transition-all hover:border-slate-400 hover:shadow-md"
          >
            <h2 className="text-xl font-bold text-slate-900 leading-snug mb-2">
              <Link href={guide.href} className="hover:text-blue-600 transition-colors">
                {guide.title}
              </Link>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">{guide.description}</p>
            <Link
              href={guide.href}
              className="inline-block mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Read the guide
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
