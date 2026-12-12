
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import FAQAccordion, { FAQItem } from "@/components/FAQAccordion";
import { FAQPageJsonLd } from "@/components/JsonLd";

// Lazy-load the interactive tool code; the static combinations table below
// stays server-rendered so crawlers can read it.
const ColorMatcherTool = dynamic(() => import("@/components/ColorMatcherTool"), {
  ssr: true,
  loading: () => <p className="text-center text-slate-500">Loading color matcher…</p>,
});

export const metadata: Metadata = {
  title: "Color Wheel for Clothes: Outfit Color Matcher",
  description:
    "Use our interactive color wheel for clothes to find matching shirt and pant combinations. Select your trouser shade for instant outfits and shoe rules.",
  alternates: {
    canonical: "https://shirtsmeer.com/color-matcher",
  },
};

const TOOL_FAQS: FAQItem[] = [
  {
    question: "How does the color wheel for clothes matching work?",
    answer:
      "The menswear color wheel pairs garments based on three classical relationships: complementary contrast (colors opposite on the wheel like blue and brown), analogous harmony (adjacent colors like green and khaki), and neutral anchoring (pairing achromatic neutrals like grey, white, and navy with any hue).",
  },
  {
    question: "What is the safest shirt and pants color combination for men?",
    answer:
      "A crisp white button-down shirt paired with tailored midnight navy blue or charcoal grey trousers is the most universally flattering and professional combination in menswear.",
  },
  {
    question: "Can you wear a black shirt with khaki pants?",
    answer:
      "Yes. A matte black shirt paired with classic light khaki pants creates sharp, modern minimalist contrast for evening dinners. Complete the outfit with clean black leather Chelsea boots.",
  },
  {
    question: "How do I match shoe leather with my shirt and pants combo?",
    answer:
      "Always match your shoes to the formality and temperature of your trousers. Dark navy and charcoal pants pair best with black oxfords or dark brown leather. Khaki and brown chinos pair naturally with cognac, walnut loafers, or clean white sneakers.",
  },
  {
    question: "Why should you avoid matching your shirt to your exact pant color?",
    answer:
      "Unless wearing a formal matching suit cut from the exact same cloth, wearing a shirt that is nearly identical to your trousers creates a flat, uniform look that makes you appear shorter.",
  },
];

export default function ColorMatcherPage() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ShirtsMeer Clothes Color Matcher",
    url: "https://shirtsmeer.com/color-matcher",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    description:
      "Free interactive color wheel for clothes tool to find matching shirt and pant combinations, footwear pairings, and color clash alerts for men.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Interactive clothes color wheel",
      "Shirt and pants color combination matching",
      "Footwear pairing guidance",
      "Color clash alerts",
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
      {/* JSON-LD WebApplication Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <FAQPageJsonLd items={TOOL_FAQS} />

      {/* Header */}
      <header className="text-center max-w-3xl mx-auto mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
          Menswear Color Theory Generator
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mt-3 mb-4">
          Color Wheel for Clothes: Interactive Shirt &amp; Pant Color Matcher
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Take the guesswork out of dressing. Use our free clothes color wheel generator to find balanced shirt and pants color combinations, leather footwear pairing rules, and color clashes to avoid.
        </p>
      </header>

      {/* Interactive Tool Component */}
      <ColorMatcherTool />

      {/* Static recommended combinations (server-rendered for crawlers) */}
      <section
        className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10"
        aria-labelledby="recommended-combinations-heading"
      >
        <h2
          id="recommended-combinations-heading"
          className="text-2xl font-bold text-slate-900 mb-3"
        >
          Recommended shirt and pant combinations
        </h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          A quick reference for the combinations covered in the guides and
          answers on this page. Use the tool above to explore them
          interactively.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm leading-relaxed text-slate-700">
            <caption className="sr-only">
              Recommended shirt, pant and shoe combinations from the
              ShirtsMeer color guides
            </caption>
            <thead>
              <tr className="border-b border-slate-200 text-slate-900">
                <th scope="col" className="py-3 pr-4 font-bold">
                  Trousers
                </th>
                <th scope="col" className="py-3 pr-4 font-bold">
                  Recommended shirt
                </th>
                <th scope="col" className="py-3 font-bold">
                  Shoes &amp; notes
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100 align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  <Link
                    href="/blog/what-color-shirt-goes-with-grey-pants"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Grey pants
                  </Link>
                </td>
                <td className="py-3 pr-4">
                  Crisp white shirt; cool pastels
                </td>
                <td className="py-3">
                  Textured weaves also work — grey carries low chromatic
                  competition
                </td>
              </tr>
              <tr className="border-b border-slate-100 align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  <Link
                    href="/blog/what-color-shirt-goes-with-navy-pants"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Midnight navy trousers
                  </Link>
                </td>
                <td className="py-3 pr-4">
                  Crisp white button-down shirt; cool pastels
                </td>
                <td className="py-3">
                  Black oxfords or dark brown leather
                </td>
              </tr>
              <tr className="border-b border-slate-100 align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  Charcoal grey trousers
                </td>
                <td className="py-3 pr-4">
                  Crisp white button-down shirt
                </td>
                <td className="py-3">
                  Black oxfords or dark brown leather
                </td>
              </tr>
              <tr className="border-b border-slate-100 align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  <Link
                    href="/blog/what-color-shirt-goes-with-brown-pants"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Rich chocolate brown pants
                  </Link>
                </td>
                <td className="py-3 pr-4">Sky blue chambray shirt</td>
                <td className="py-3">
                  Complementary contrast — blue&apos;s cool undertones balance
                  brown&apos;s warm base
                </td>
              </tr>
              <tr className="border-b border-slate-100 align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  <Link
                    href="/blog/what-color-shirt-goes-with-khaki-pants"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Classic tan khaki chinos
                  </Link>
                </td>
                <td className="py-3 pr-4">
                  <Link
                    href="/blog/what-color-pants-go-with-blue-shirt"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Deep navy button-up shirt
                  </Link>
                </td>
                <td className="py-3">
                  Cognac or walnut loafers, or clean white sneakers
                </td>
              </tr>
              <tr className="border-b border-slate-100 align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  Light khaki pants
                </td>
                <td className="py-3 pr-4">Matte black shirt</td>
                <td className="py-3">
                  Clean black leather Chelsea boots
                </td>
              </tr>
              <tr className="border-b border-slate-100 align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  <Link
                    href="/blog/what-color-shirt-goes-with-olive-green-pants"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Olive green pants
                  </Link>
                </td>
                <td className="py-3 pr-4">
                  Crisp white or cream shirt
                </td>
                <td className="py-3">
                  Clean, fresh contrast; navy or black for a darker look
                </td>
              </tr>
              <tr className="border-b border-slate-100 align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  <Link
                    href="/blog/what-color-shirt-goes-with-black-pants"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Black pants
                  </Link>
                </td>
                <td className="py-3 pr-4">
                  White or light blue shirt
                </td>
                <td className="py-3">
                  Reliable for the office; black leather shoes
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-3 pr-4 font-medium text-slate-900">
                  <Link
                    href="/blog/what-color-shirt-goes-with-blue-jeans"
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Blue jeans
                  </Link>
                </td>
                <td className="py-3 pr-4">
                  White shirt; navy or olive with light wash
                </td>
                <td className="py-3">
                  Match contrast to the wash; white sneakers or brown loafers
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* In-Depth Informational Guide */}
      <article className="prose prose-slate max-w-none text-slate-800 leading-relaxed mt-14 bg-slate-50 p-6 sm:p-10 rounded-2xl border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          How to Use the Clothes Color Wheel for Men's Outfits
        </h2>
        <p>
          Most men struggle with daily style choices not because they lack quality garments, but because they assemble outfits without understanding value contrast and color temperature. A tailored pair of trousers instantly loses its sophistication when paired with a shirt that shares an identical visual weight or clashes in chromatic warmth.
        </p>
        <p>
          Our interactive <strong>color wheel for clothes</strong> applies classical color harmony formulas specifically adapted for masculine tailoring:
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
          1. Neutral Anchoring (The 80/20 Rule)
        </h3>
        <p>
          Foundational trousers—such as{" "}
          <Link href="/blog/what-color-shirt-goes-with-grey-pants" className="text-blue-600 font-medium hover:underline">
            tailored grey pants
          </Link>{" "}
          and{" "}
          <Link href="/blog/what-color-shirt-goes-with-navy-pants" className="text-blue-600 font-medium hover:underline">
            midnight navy trousers
          </Link>
          —serve as achromatic or near-neutral anchors. Because they carry low chromatic competition, they safely accommodate high-contrast white shirts, cool pastels, and textured weaves without clashing.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
          2. Complementary Contrast (Opposites on the Wheel)
        </h3>
        <p>
          Colors that sit opposite each other on the color wheel create maximum visual energy. The classic menswear example is pairing a sky blue chambray shirt with{" "}
          <Link href="/blog/what-color-shirt-goes-with-brown-pants" className="text-blue-600 font-medium hover:underline">
            rich chocolate brown pants
          </Link>
          . Blue's cool undertones neutralize the warm orange-red base of the brown cotton, creating an eye-catching, sophisticated balance.
        </p>

        <h3 className="text-xl font-bold text-slate-900 mt-6 mb-2">
          3. Value Contrast (Dark vs. Light)
        </h3>
        <p>
          When styling lighter bottoms like{" "}
          <Link href="/blog/what-color-shirt-goes-with-khaki-pants" className="text-blue-600 font-medium hover:underline">
            classic tan khaki chinos
          </Link>
          , you must provide grounding contrast up top. A deep navy button-up shirt visually broadens the chest and shoulders while slimming the waistline, preventing the washed-out appearance caused by pale tone-on-tone dressing.
        </p>
      </article>

      {/* Tool FAQs */}
      <FAQAccordion items={TOOL_FAQS} />
    </div>
  );
}
