import { sections } from "../_lib/content";

export function ReferenceList() {
    const referenceSection = sections.find((s) => s.id === "nguon");

    if (!referenceSection) return null;

    return (
        <div className="mt-12 border-t border-border-light pt-8" id="nguon">
            <h2 className="mb-6 font-[family-name:var(--font-lora)] text-2xl font-bold text-accent-navy">
                Nguồn Trích Dẫn
            </h2>
            <div className="space-y-4">
                {referenceSection.content.map((block, idx) => {
                    if (block.type === "paragraph") {
                        const rawHtml = block.text;

                        return (
                            <div
                                key={idx}
                                className="flex items-start gap-3 pl-8 -indent-8"
                            >
                                <span className="font-semibold text-accent-navy/80 w-6 flex-shrink-0 indent-0">
                                    [{idx + 1}]
                                </span>
                                <p
                                    className="text-sm leading-relaxed text-text-secondary w-full indent-0 md:text-base font-[family-name:var(--font-source-serif)]"
                                    dangerouslySetInnerHTML={{ __html: rawHtml }}
                                />
                            </div>
                        );
                    }
                    return null;
                })}
            </div>
        </div>
    );
}
