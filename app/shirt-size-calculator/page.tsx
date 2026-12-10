import type { Metadata } from "next";
import Link from "next/link";
import SizeCalculator from "./SizeCalculator";
import FAQAccordion, { FAQItem } from "@/components/FAQAccordion";
import { BreadcrumbJsonLd, FAQPageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Shirt Size Calculator: Find Your Dress Shirt Size (US & EU)",
  description:
    "Find your dress shirt size from neck, sleeve and chest measurements. Switch between inches and centimetres and see your US and EU sizes instantly.",
  alternates: {
    canonical: "https://shirtsmeer.com/shirt-size-calculator",
  },
};

const TOOL_FAQS: FAQItem[] = [
  {
    question: "How do I measure my neck for a dress shirt?",
    answer:
      "Wrap a soft tape around the middle of your neck, keeping two fingers between the tape and your neck so the collar will close comfortably. Measure in inches or centimetres and round to the nearest half inch.",
  },
  {
    question: "How do I measure my sleeve length?",
    answer:
      "Measure from the centre of the back of your neck, across the shoulder, and down to the wrist bone, with your arm relaxed at your side. This is the sleeve length used for dress shirt sizing.",
  },
  {
    question: "What is my US shirt size from my chest measurement?",
    answer:
      "As a general guide, a 34 to 36 inch chest is a US size S, 38 to 40 is M, 42 to 44 is L, 46 to 48 is XL, and 50 to 52 is 2XL. Brands vary, so always check the brand's own size chart.",
  },
  {
    question: "What is the difference between US and EU shirt sizes?",
    answer:
      "US dress shirts are usually sold by neck and sleeve measurements, such as 16 x 34, while casual shirts use letter sizes such as M or L. EU sizes use a number, such as 48 for a US M, based on the chest measurement in centimetres.",
  },
  {
    question: "Why does the same size fit differently between brands?",
    answer:
      "Each brand cuts its shirts to its own pattern, so a medium in one brand can feel like a small in another. Some brands, such as Untuckit, run small. Compare your measurements with the brand's size chart rather than relying on the letter size alone.",
  },
];

export default function ShirtSizeCalculatorPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ShirtsMeer Shirt Size Calculator",
    url: "https://shirtsmeer.com/shirt-size-calculator",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    description:
      "Free shirt size calculator that converts neck, sleeve and chest measurements in inches or centimetres into US and EU dress shirt sizes.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Neck, sleeve and chest inputs",
      "Inches and centimetres toggle",
      "US and EU size output",
      "Measurement validation",
    ],
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: "ShirtsMeer",
      url: "https://shirtsmeer.com/",
    },
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://shirtsmeer.com" },
          { name: "Shirt Size Calculator", url: "https://shirtsmeer.com/shirt-size-calculator" },
        ]}
      />
      <FAQPageJsonLd items={TOOL_FAQS} />

      <header className="text-center max-w-3xl mx-auto mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
          Free Shirt Size Tool
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mt-3 mb-4">
          Shirt Size Calculator: Find Your Dress Shirt Size
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Enter your neck, sleeve and chest measurements in inches or centimetres to find your
          dress shirt size, your US letter size, and your EU size. Use a soft tape measure and
          measure over a thin shirt for the most accurate result.
        </p>
      </header>

      <SizeCalculator />

      <section aria-labelledby="worked-example-heading" className="mt-12">
        <h2 id="worked-example-heading" className="text-2xl font-bold text-slate-900 mb-4">
          Worked example
        </h2>
        <p className="text-base text-slate-700 leading-relaxed mb-4">
          A man with a 16 inch neck, a 34 inch sleeve and a 42 inch chest works through the
          calculator like this. His neck and sleeve give his dress shirt size directly, and his
          chest measurement gives his letter size.
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Measurement</th>
                <th scope="col" className="px-4 py-3 font-semibold">Inches</th>
                <th scope="col" className="px-4 py-3 font-semibold">Centimetres</th>
                <th scope="col" className="px-4 py-3 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700 bg-white">
              <tr>
                <td className="px-4 py-3">Neck</td>
                <td className="px-4 py-3">16</td>
                <td className="px-4 py-3">41</td>
                <td className="px-4 py-3">Dress shirt size 16 &times; 34</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Sleeve</td>
                <td className="px-4 py-3">34</td>
                <td className="px-4 py-3">86</td>
                <td className="px-4 py-3">Dress shirt size 16 &times; 34</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Chest</td>
                <td className="px-4 py-3">42</td>
                <td className="px-4 py-3">107</td>
                <td className="px-4 py-3">US size L, EU size 50</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-base text-slate-700 leading-relaxed mt-4">
          Result: a dress shirt size of <strong>16 &times; 34</strong>, a US size of{" "}
          <strong>L</strong>, and an EU size of <strong>50</strong>. Try your own measurements in
          the calculator above.
        </p>
      </section>

      <article className="prose prose-slate max-w-none text-slate-800 leading-relaxed mt-12 bg-slate-50 p-6 sm:p-10 rounded-2xl border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">How to use your result</h2>
        <p>
          Your dress shirt size is your neck measurement followed by your sleeve length, for
          example 16 &times; 34. That pair is the size to look for on a dress shirt label. Your
          letter size, such as L, is the size used for most casual and untucked shirts, and your
          EU number is the size used by many European brands.
        </p>
        <p>
          Sizes still vary between brands, so compare your measurements with the brand&apos;s own
          size chart before ordering. If a shirt feels tight in the collar or across the chest,
          check the fit points in our{" "}
          <Link href="/blog/how-a-dress-shirt-should-fit-guide" className="text-blue-600 font-medium hover:underline">
            dress shirt fit guide
          </Link>
          , and read our{" "}
          <Link href="/blog/untuckit-shirts-sizing-and-fit-guide" className="text-blue-600 font-medium hover:underline">
            Untuckit sizing guide
          </Link>{" "}
          before ordering from a brand that runs small.
        </p>
      </article>

      <FAQAccordion items={TOOL_FAQS} />
    </div>
  );
}
