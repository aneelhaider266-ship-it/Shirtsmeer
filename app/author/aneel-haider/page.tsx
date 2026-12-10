import type { Metadata } from "next";
import Link from "next/link";
import { PersonJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Aneel Haider, Founder & Editor of ShirtsMeer",
  },
  description:
    "Meet Aneel Haider, founder and editor of ShirtsMeer — seven-plus years of personal experience in men's shirt styling, outfit coordination and colour combinations.",
  alternates: {
    canonical: "https://shirtsmeer.com/author/aneel-haider",
  },
  openGraph: {
    type: "profile",
    url: "https://shirtsmeer.com/author/aneel-haider",
    title: "Aneel Haider, Founder & Editor of ShirtsMeer",
    description:
      "Meet Aneel Haider, founder and editor of ShirtsMeer, a men's style publication.",
    images: [
      {
        url: "https://shirtsmeer.com/navy-shirt-beige-chinos-editorial.webp",
        width: 1200,
        height: 900,
        alt: "Aneel Haider, Founder & Editor of ShirtsMeer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aneel Haider, Founder & Editor of ShirtsMeer",
    description:
      "Meet Aneel Haider, founder and editor of ShirtsMeer, a men's style publication.",
    images: ["https://shirtsmeer.com/navy-shirt-beige-chinos-editorial.webp"],
  },
};

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/aneelhaider2/" },
  { label: "Facebook", href: "https://www.facebook.com/share/1KbYNNF1sQ/" },
  { label: "X", href: "https://x.com/Aneel7157791" },
  { label: "TikTok", href: "https://www.tiktok.com/@aneelhaider014" },
];

export default function AneelHaiderAuthorPage() {
  return (
    <>
      <PersonJsonLd />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">Author</span>
        </nav>

        <header className="border-b border-slate-200 pb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
            ShirtsMeer Editorial
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Aneel Haider
          </h1>
          <p className="mt-3 text-lg font-semibold text-slate-700">
            Founder &amp; Editor of ShirtsMeer
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Aneel Haider is the founder and editor of ShirtsMeer, an independent
            men&apos;s style publication focused on practical clothing guidance,
            shirt-and-trouser color combinations, and everyday outfit decisions.
          </p>
          <p className="mt-3 leading-relaxed text-slate-600">
            He has at least seven years of personal experience and interest in
            men&apos;s fashion, shirt styling, outfit coordination, and colour
            combinations. That experience is personal and practical: it comes
            from following men&apos;s style closely, thinking through everyday
            outfits, and writing about what works in ordinary situations. It
            is not presented here as professional employment in the fashion
            industry, and no formal fashion-industry credentials are claimed.
          </p>
        </header>

        <section className="py-8">
          <h2 className="text-xl font-bold text-slate-900">Editorial focus</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            ShirtsMeer aims to make men&apos;s style easier to apply. Its guides
            explain color coordination, wardrobe basics, shirt fabrics, fit,
            and useful clothing choices in clear, practical language. The
            editorial approach prioritizes understandable explanations and
            useful outfit examples over trend-driven language.
          </p>
          <p className="mt-3 leading-relaxed text-slate-700">
            Colour matching is the core of the publication. The guides start
            with the five core trouser colours — grey, navy, brown, khaki,
            and olive — and work through which shirt colours go with each
            one, in which situations, and with which shoes. Around that core,
            ShirtsMeer covers shirt fabrics, collars, fit and sizing, and
            shirt care, so a reader can move from choosing a colour to
            choosing a fabric, checking the fit, and looking after the shirt
            afterwards.
          </p>
          <p className="mt-3 leading-relaxed text-slate-700">
            The questions the guides answer are deliberately practical:
            whether a chambray shirt works with olive green chinos, how to
            choose a shirt for grey trousers, and when Oxford cloth is a
            better choice than poplin or twill. Readers can also try the{" "}
            <Link href="/color-matcher" className="font-semibold text-blue-700 hover:underline">
              interactive Color Matcher
            </Link>{" "}
            to compare shirt and trouser combinations, and browse the full
            collection on the{" "}
            <Link href="/blog" className="font-semibold text-blue-700 hover:underline">
              guides page
            </Link>
            .
          </p>
        </section>

        <section className="border-t border-slate-200 py-8">
          <h2 className="text-xl font-bold text-slate-900">How the guides are built</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            ShirtsMeer&apos;s styling guides use practical color relationships
            and garment context. For each pairing, the guides consider the
            lightness and depth of each color, warm or cool undertones,
            fabric texture, fit, footwear, and the formality of the occasion.
            A pairing that works for relaxed chinos may not be appropriate
            for a formal office or an evening event, so the guides explain
            the context rather than treating every combination as universal.
          </p>
          <p className="mt-3 leading-relaxed text-slate-700">
            The same approach applies to fabrics and fit. The guides consider
            weave, texture, garment shape, and the way a piece is intended
            to be worn, and they explain how shoes, belts, and dress codes
            affect whether an outfit feels casual, smart-casual, or formal.
            The aim is to explain the reason behind a recommendation in
            plain language, without assuming specialist tailoring knowledge.
          </p>
          <p className="mt-3 leading-relaxed text-slate-700">
            Colour and contrast sit at the centre of that approach. The
            guides explain how light, dark, warm, and cool shades work
            together, where a stronger contrast helps an outfit, and where a
            softer, closer pairing is the better choice. Rather than giving
            a single rule for every situation, they show how the same shirt
            colour can read differently with grey trousers, navy trousers,
            or olive chinos — and why the occasion and the rest of the
            outfit change the answer.
          </p>
        </section>

        <section className="border-t border-slate-200 py-8">
          <h2 className="text-xl font-bold text-slate-900">Product research and reviews</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Brand and product articles are based on the information
            identified in each guide, such as manufacturers&apos; product
            descriptions, published fabric specifications, size charts, care
            instructions, and stated return policies. ShirtsMeer links to
            relevant brand information where it supports a buying detail.
            Product specifications, prices, stock, and policies can change,
            so readers should confirm the current details on the
            retailer&apos;s page before ordering.
          </p>
          <p className="mt-3 leading-relaxed text-slate-700">
            A research-based comparison is not the same as a hands-on test.
            Unless an article explicitly says that a product was personally
            tested, ShirtsMeer does not claim first-hand wear, wash, fit,
            or durability results. Where a product has not been tested, the
            guides explain the limits of the available information and focus
            on helping readers compare the options.
          </p>
        </section>

        <section className="border-t border-slate-200 py-8">
          <h2 className="text-xl font-bold text-slate-900">Who the guides are for</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            ShirtsMeer&apos;s readers include men building a work wardrobe,
            choosing an outfit for an event, or getting more use from clothes
            they already own. The guides are written for those everyday
            decisions, not for keeping up with fast-moving trends.
          </p>
          <p className="mt-3 leading-relaxed text-slate-700">
            The guides are reviewed when important product information
            changes or a reader identifies a possible error. If you spot an
            inaccurate detail, a broken source, or an unclear recommendation,
            please send the page URL and a short explanation through the{" "}
            <Link href="/contact" className="font-semibold text-blue-700 hover:underline">
              contact page
            </Link>
            . Corrections are assessed and content is updated when the
            evidence supports a change.
          </p>
          <Link
            href="/blog"
            className="mt-5 inline-flex font-semibold text-blue-700 hover:underline"
          >
            Browse ShirtsMeer guides
          </Link>
        </section>

        <section className="border-t border-slate-200 pt-8">
          <h2 className="text-xl font-bold text-slate-900">Connect with Aneel</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            His TikTok profile describes the aim simply as helping men dress
            with confidence, through men&apos;s style, clothing guides, and
            outfit color combinations.
          </p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {socialLinks.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-500 hover:text-blue-700"
                >
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
