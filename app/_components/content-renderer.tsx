import { sections } from "../_lib/content";
import { SectionHeading } from "./section-heading";
import { BlockquoteCard } from "./blockquote-card";
import { AcademicTable } from "./academic-table";
import { CitationPopover } from "./citation-popover";
import { ReferenceList } from "./reference-list";

export function ContentRenderer() {
  return (
    <article className="px-5 py-8 md:px-8 lg:px-12 lg:py-16">
      {sections.filter((s) => s.id !== "nguon").map((section) => (
        <section key={section.id} className="mb-12 md:mb-16 last:mb-0">
          <SectionHeading id={section.id}>{section.title}</SectionHeading>

          {section.content.map((block, idx) => {
            switch (block.type) {
              case "paragraph": {
                // Parse the citations [1], [2], etc.
                const parts = block.text.split(/(\[\d+\])/g);
                return (
                  <p
                    key={idx}
                    className="mb-5 md:mb-6 max-w-prose text-[0.95rem] md:text-[1.05rem] leading-[1.8] md:leading-[1.9] text-text-primary text-left md:text-justify first-of-type:first-letter:float-left first-of-type:first-letter:mr-2.5 md:first-of-type:first-letter:mr-3 first-of-type:first-letter:text-[4rem] md:first-of-type:first-letter:text-[4.5rem] first-of-type:first-letter:font-bold first-of-type:first-letter:text-accent-gold-light first-of-type:first-letter:leading-[0.75] first-of-type:first-letter:mt-1.5 first-of-type:first-letter:font-[family-name:var(--font-lora)]"
                  >
                    {parts.map((part, pIdx) => {
                      const match = part.match(/\[(\d+)\]/);
                      if (match) {
                        return (
                          <CitationPopover
                            key={pIdx}
                            citationId={parseInt(match[1])}
                          />
                        );
                      }
                      return <span key={pIdx}>{part}</span>;
                    })}
                  </p>
                );
              }

              case "blockquote":
                return (
                  <BlockquoteCard key={idx} attribution={block.attribution}>
                    {block.text}
                  </BlockquoteCard>
                );

              case "table":
                return (
                  <AcademicTable
                    key={idx}
                    data={block.data}
                    caption={block.caption}
                  />
                );

              case "subheading": {
                const subId = block.text
                  .toLowerCase()
                  .replace(/[^a-zA-Z0-9\u00C0-\u024F\u1E00-\u1EFF]+/g, "-")
                  .replace(/^ngày-(\d+).*/, "ngay-$1")
                  .replace(/-+$/, "");

                return (
                  <SectionHeading key={idx} id={subId} level={2}>
                    {block.text}
                  </SectionHeading>
                );
              }

              default:
                return null;
            }
          })}
        </section>
      ))}
      <ReferenceList />
    </article>
  );
}
