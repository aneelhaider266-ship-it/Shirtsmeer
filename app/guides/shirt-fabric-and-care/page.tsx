import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Shirt Fabric & Care Guides: Poplin, Twill, Oxford & Washing",
  description:
    "Compare shirt fabrics and learn how to care for them. Poplin vs twill vs Oxford, white dress shirts, button-down styles, plus stain and wash guides.",
  alternates: {
    canonical: "https://shirtsmeer.com/guides/shirt-fabric-and-care",
  },
};

const GUIDES = [
  {
    href: "/blog/poplin-vs-twill-vs-oxford-shirt-fabrics",
    title: "Broadcloth vs Oxford: Poplin, Twill & Shirt Fabric Guide",
    description:
      "How poplin, twill and Oxford differ in weave, texture, formality and creasing, so you can choose the right fabric for work or weekends.",
  },
  {
    href: "/blog/best-white-dress-shirts-for-men",
    title: "Best White Dress Shirts for Men: How to Choose the Right One",
    description:
      "Compare white dress shirt fabrics, collars, fit, opacity and easy-care features before choosing a shirt for work or formal occasions.",
  },
  {
    href: "/blog/white-button-down-shirts-for-men",
    title: "White Button-Down Shirts for Men: Oxford, Casual and Smart-Casual Guide",
    description:
      "Choose a white button-down shirt by comparing Oxford and casual fabrics, collar styles, fit and outfit combinations.",
  },
  {
    href: "/blog/button-up-vs-button-down-shirt",
    title: "Button-Up vs Button-Down Shirts: What's the Difference?",
    description:
      "How collar buttons change a shirt, which style is dressier, and when to wear each with a tie, a blazer or on its own.",
  },
  {
    href: "/shirt-care",
    title: "Shirt Care Guides",
    description:
      "Step-by-step guides to washing, ironing and removing stains from dress shirts, including collar marks, sweat stains, coffee and red wine.",
  },
];

export default function ShirtFabricAndCarePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://shirtsmeer.com" },
          { name: "Shirt Fabric & Care", url: "https://shirtsmeer.com/guides/shirt-fabric-and-care" },
        ]}
      />

      <header className="border-b border-slate-200 pb-8 mb-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Shirt Fabric &amp; Care Guides
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-4 max-w-3xl">
          Fabric decides how a shirt looks, feels and wears — and how you should wash it. Compare
          the main shirting fabrics, choose a white shirt with confidence, and keep it looking good
          with the right care.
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
