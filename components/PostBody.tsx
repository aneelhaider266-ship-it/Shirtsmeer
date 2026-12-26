
import React from "react";
import Link from "next/link";
import QuickAnswerBox from "@/components/QuickAnswerBox";
import FAQAccordion from "@/components/FAQAccordion";
import ColorSwatch from "@/components/ColorSwatch";
import { ColourMatcherCta } from "@/components/EngagementCta";

// Render Markdown-style links in JSON content. Internal paths stay on-site;
// external destinations open separately.
function renderText(text: any): React.ReactNode {
  if (typeof text !== "string") return text;

  const linkPattern = /(\[[^\]]+\]\((?:\/[^\s)]+|https?:\/\/[^\s)]+)\))/g;
  const parts = text.split(linkPattern);

  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[^\s)]+|https?:\/\/[^\s)]+)\)$/);
    if (!match) return part;

    if (match[2].startsWith("/")) {
      return (
        <Link key={i} href={match[2]} className="text-blue-700 underline underline-offset-2 hover:text-blue-900">
          {match[1]}
        </Link>
      );
    }

    return (
      <a key={i} href={match[2]} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">
        {match[1]}
      </a>
    );
  });
}

// One generator is shared by the TOC and its section headings. The index
// guarantees unique IDs even when headings happen to have identical wording.
function getSectionId(heading: string, index: number): string {
  const headingSlug = heading
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `grey-pants-section-${index + 1}-${headingSlug}`;
}

function SectionBlock({
  section,
  sectionId,
}: {
  section: any;
  sectionId?: string;
}) {
  if (!section) return null;

  return (
    <div className="my-8">
      {section.heading && (
        <h2
          id={sectionId}
          className="scroll-mt-24 text-2xl font-bold text-slate-900 mt-8 mb-4 tracking-tight"
        >
          {section.heading}
        </h2>
      )}

      {Array.isArray(section.paragraphs) &&
        section.paragraphs.map((p: any, idx: number) => (
          <p
            key={idx}
            className="my-4 text-slate-700 leading-relaxed text-base"
          >
            {renderText(p)}
          </p>
        ))}

      {Array.isArray(section.bullets) && section.bullets.length > 0 && (
        <ul className="my-4 space-y-3 text-slate-700 list-disc list-inside">
          {section.bullets.map((b: any, idx: number) => (
            <li key={idx} className="leading-relaxed">
              {typeof b === "string" ? (
                renderText(b)
              ) : (
                <>
                  {b.label && (
                    <strong className="text-slate-900 font-semibold">
                      {b.label}:{" "}
                    </strong>
                  )}
                  <span>{renderText(b.text || "")}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function TableOfContents({ sections }: { sections: any[] }) {
  return (
    <nav
      aria-label="Table of contents"
      className="not-prose my-8 rounded-2xl border border-[#D9CBB5] bg-[#F5F2EB] p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <span aria-hidden="true" className="h-8 w-1 rounded-full bg-[#78836A]" />
        <h2 className="font-serif text-xl font-semibold tracking-tight text-[#252923] sm:text-2xl">
          In this guide
        </h2>
      </div>
      <ol className="grid list-none grid-cols-1 gap-x-6 gap-y-1 p-0 sm:grid-cols-2">
        {sections.map((section, index) => {
          const id = getSectionId(section.heading, index);
          return (
            <li key={id} className="m-0 border-b border-[#D9CBB5]/70 last:border-0 sm:last:border-b">
              <a
                href={`#${id}`}
                className="group flex min-h-11 items-start gap-3 rounded-md px-2 py-2 text-sm leading-5 text-[#252923] transition-colors hover:bg-white/70 hover:text-[#78836A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78836A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F2EB] sm:text-[0.9375rem]"
              >
                <span aria-hidden="true" className="mt-px w-6 shrink-0 font-serif text-xs font-semibold tracking-wide text-[#78836A]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-medium decoration-[#78836A]/50 underline-offset-4 group-hover:underline">
                  {section.heading}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// Responsive shirt and outfit pairing table.
function PairingTable({
  caption,
  rows,
}: {
  caption?: string;
  rows: any[];
}) {
  const columns = Object.keys(rows[0] || {});

  if (columns.length === 0) return null;

  const label = (key: string) =>
    key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

  const titleColumn = columns[0];

  return (
    <div className="my-8 not-prose">
      {caption && (
        <p className="mb-3 text-sm font-semibold leading-6 text-slate-800 sm:text-base">
          {caption}
        </p>
      )}

      {/* Mobile: readable stacked outfit cards, no horizontal scrolling. */}
      <div className="grid gap-3 sm:hidden">
        {rows.map((row: any, i: number) => (
          <article key={i} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <h3 className="bg-slate-50 px-4 py-3 text-base font-bold text-slate-900">
              {renderText(row[titleColumn])}
            </h3>
            <dl className="divide-y divide-slate-100 px-4">
              {columns.slice(1).map((col) => (
                <div key={col} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-3 py-3">
                  <dt className="text-xs font-semibold leading-5 text-slate-500">{label(col)}</dt>
                  <dd className="text-sm leading-5 text-slate-700">{renderText(row[col])}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      {/* Tablet and desktop: retain the comparison table. */}
      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 sm:block">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-900">
            <tr>
              {columns.map((col) => (
                <th key={col} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                  {label(col)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700">
            {rows.map((row: any, i: number) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col} className="px-4 py-3 align-top">{renderText(row[col])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Amazon affiliate product recommendations.
function ProductRecommendations({
  products,
  heading,
  intro,
}: {
  products: any[];
  heading?: string;
  intro?: string;
}) {
  const validProducts = products.filter(
    (product) =>
      product &&
      typeof product.name === "string" &&
      typeof product.url === "string" &&
      /^https?:\/\//i.test(product.url)
  );

  if (validProducts.length === 0) return null;

  return (
    <section className="my-12 not-prose" aria-label="Product recommendations">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          {heading || "Recommended Men's Outfit Essentials"}
        </h2>

        {intro && (
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {intro}
          </p>
        )}
      </div>

      <p className="mb-4 text-xs leading-relaxed text-slate-500">
        As an Amazon Associate I earn from qualifying purchases.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {validProducts.map((product, idx) => (
          <article
            key={`${product.url}-${idx}`}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            {product.category && (
              <span className="mb-3 inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {product.category}
              </span>
            )}

            <h3 className="text-lg font-bold leading-snug text-slate-900">
              {product.name}
            </h3>

            {product.description && (
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                {product.description}
              </p>
            )}

            <a
              href={product.url}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              aria-label={`View ${product.name} on Amazon`}
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
            >
              View on Amazon
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function PostBody({
  content,
  post,
}: {
  content?: any;
  post?: any;
}) {
  if (!content) {
    return (
      <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed">
        <p className="text-lg text-slate-700 leading-relaxed">
          {post?.leadExcerpt || post?.description}
        </p>
      </div>
    );
  }

  const sections = Array.isArray(content.sections)
    ? content.sections
    : [];

  const faqs = Array.isArray(content.faqs)
    ? content.faqs
    : post?.faqs || [];

  const swatches = Array.isArray(content.swatches)
    ? content.swatches
    : [];

  const tableRows = Array.isArray(content.tableRows)
    ? content.tableRows
    : [];

  const afterTable = Array.isArray(content.afterTable)
    ? content.afterTable
    : [];

  const products = Array.isArray(content.products)
    ? content.products
    : [];

  // Deliberately enable the TOC only for this article. Other posts keep their
  // current presentation and do not receive section IDs.
  const hasGreyPantsToc = post?.slug === "what-color-shirt-goes-with-grey-pants";
  const tocSections = hasGreyPantsToc ? [...sections, ...afterTable] : sections;

  return (
    <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed">
      {/* 1. Quick Answer */}
      {content.quickAnswer && (
        <QuickAnswerBox title={content.quickAnswerTitle || "Quick Answer"}>
          {content.quickAnswer}
        </QuickAnswerBox>
      )}

      {hasGreyPantsToc && sections.length > 0 && (
        <TableOfContents sections={tocSections} />
      )}

      {/* 2. Introduction */}
      {content.intro && (
        <p className="my-6 text-lg font-normal leading-relaxed text-slate-700">
          {content.intro}
        </p>
      )}

      {/* 3. Color Swatches */}
      {swatches.length > 0 && (
        <div className="my-6 not-prose">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-500">
            {content.swatchHeading || "Recommended Color Swatches"}
          </h2>

          <div className="flex flex-wrap gap-2">
            {swatches.map((s: any, idx: number) => (
              <ColorSwatch
                key={idx}
                colorName={s.name || s.colorName}
                hex={s.hex}
                role={s.role}
              />
            ))}
          </div>
        </div>
      )}

      {/* Colour Matcher prompt: after intro/swatches, before the deep sections */}
      <ColourMatcherCta slug={post?.slug} placement="article_intro" />

      {/* 4. Article Sections */}
      {sections.map((section: any, idx: number) => (
        <React.Fragment key={idx}>
          <SectionBlock
            section={section}
            sectionId={
              hasGreyPantsToc && section.heading
                ? getSectionId(section.heading, idx)
                : undefined
            }
          />
          {content.tableAfterSection === idx + 1 && tableRows.length > 0 && (
            <PairingTable
              caption={content.tableCaption}
              rows={tableRows}
            />
          )}
        </React.Fragment>
      ))}

      {/* 5. Pairing Table (default position for articles without a custom placement) */}
      {content.tableAfterSection == null && tableRows.length > 0 && (
        <PairingTable
          caption={content.tableCaption}
          rows={tableRows}
        />
      )}

      {/* 6. Additional Sections */}
      {afterTable.map((section: any, idx: number) => (
        <SectionBlock
          key={`after-${idx}`}
          section={section}
          sectionId={
            hasGreyPantsToc && section.heading
              ? getSectionId(section.heading, sections.length + idx)
              : undefined
          }
        />
      ))}

      {/* 7. Amazon Product Recommendations */}
      {products.length > 0 && (
        <ProductRecommendations
          products={products}
          heading={content.productsHeading}
          intro={content.productsIntro}
        />
      )}

      {/* 8. FAQs */}
      {faqs.length > 0 && <FAQAccordion items={faqs} />}
    </div>
  );
}
