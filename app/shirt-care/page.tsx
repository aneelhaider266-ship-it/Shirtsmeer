import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Shirt Care Guides: Washing, Ironing & Stain Removal",
  description:
    "Learn how to wash, iron and remove stains from dress shirts. Step-by-step care guides for collars, sweat marks, coffee, red wine and everyday washing.",
  alternates: {
    canonical: "https://shirtsmeer.com/shirt-care",
  },
};

const CARE_GUIDES = [
  {
    slug: "ring-around-the-collar",
    title: "How to Remove Ring Around the Collar from a Dress Shirt",
    description:
      "Treat the collar with liquid detergent or stain remover before washing, and stop the line of body oil and dirt from coming back.",
  },
  {
    slug: "yellow-underarm-stains",
    title: "How to Remove Yellow Underarm Stains from White Shirts",
    description:
      "Soak the underarm area with an oxygen-based stain remover or a baking soda paste, then wash as the care label directs.",
  },
  {
    slug: "how-to-wash-a-dress-shirt",
    title: "How to Wash a Dress Shirt: A Step-by-Step Guide",
    description:
      "Care labels, water temperature, machine and hand washing, drying, and the mistakes that damage dress shirts.",
  },
  {
    slug: "coffee-stains-white-shirt",
    title: "How to Remove Coffee Stains from a White Shirt",
    description:
      "Blot, rinse with cold water and pre-treat with detergent. Covers fresh stains, dried stains, and coffee with milk or sugar.",
  },
  {
    slug: "red-wine-stains-shirt",
    title: "How to Remove Red Wine Stains from a Shirt",
    description:
      "Blot, flush with cold water, pre-treat with detergent, and wash as the care label directs.",
  },
  {
    slug: "how-to-iron-a-dress-shirt",
    title: "How to Iron a Dress Shirt: Step-by-Step Guide",
    description:
      "Iron in the right order — collar, cuffs, sleeves, yoke, back and front — with settings by fabric and crease-free storage tips.",
  },
];

const TOOLS = [
  {
    href: "/shirt-size-calculator",
    title: "Shirt Size Calculator",
    description:
      "Find your dress shirt size from neck, sleeve and chest measurements, in inches or centimetres, with US and EU sizes.",
  },
  {
    href: "/color-matcher",
    title: "Shirt & Pant Color Matcher",
    description:
      "Pick a replacement shirt colour that works with your trousers, using our interactive clothes colour wheel.",
  },
];

export default function ShirtCarePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://shirtsmeer.com" },
          { name: "Shirt Care Guides", url: "https://shirtsmeer.com/shirt-care" },
        ]}
      />

      <header className="border-b border-slate-200 pb-8 mb-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Shirt Care Guides
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-4 max-w-3xl">
          Practical, step-by-step guides to washing, ironing and removing stains from dress shirts.
          Every guide starts with the care label, treats the stain before washing, and warns you not
          to tumble-dry a shirt until the stain is gone.
        </p>
      </header>

      <section aria-labelledby="care-guides-heading">
        <h2 id="care-guides-heading" className="text-2xl font-bold text-slate-900 mb-2">
          Care guides
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          Start with the stain or care task you need, then follow the step-by-step guide.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {CARE_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2">
                <Link href={`/blog/${guide.slug}`} className="hover:text-blue-700 hover:underline">
                  {guide.title}
                </Link>
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">{guide.description}</p>
              <Link
                href={`/blog/${guide.slug}`}
                className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:underline hover:text-blue-800"
              >
                Read the guide
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="care-tools-heading" className="mt-12">
        <h2 id="care-tools-heading" className="text-2xl font-bold text-slate-900 mb-6">
          Helpful tools
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {TOOLS.map((tool) => (
            <article
              key={tool.href}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6"
            >
              <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2">
                <Link href={tool.href} className="text-blue-600 hover:underline hover:text-blue-800">
                  {tool.title}
                </Link>
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">{tool.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
