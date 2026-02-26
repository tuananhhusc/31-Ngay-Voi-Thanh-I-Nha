"use client";

import { useState, useRef, useEffect } from "react";
import { sections } from "../_lib/content";

interface CitationPopoverProps {
    citationId: number;
}

export function CitationPopover({ citationId }: CitationPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    // Find the citation text from the content
    const referenceSection = sections.find((s) => s.id === "nguon");
    const block = referenceSection?.content[citationId - 1];
    const citationText = block && block.type === "paragraph" ? block.text : "";

    // Close popover when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                popoverRef.current &&
                !popoverRef.current.contains(event.target as Node) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [isOpen]);

    // Handle escape key
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener("keydown", handleKeyDown);
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        }
    }, [isOpen]);

    return (
        <span className="relative inline-block">
            <button
                ref={buttonRef}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={`View citation ${citationId}`}
                aria-expanded={isOpen}
                className="mx-0.5 inline-flex h-4 w-4 -translate-y-2 items-center justify-center rounded-full bg-accent-navy/10 text-[0.6rem] font-medium text-accent-navy transition-colors hover:bg-accent-navy hover:text-white"
            >
                {citationId}
            </button>

            {isOpen && (
                <div
                    ref={popoverRef}
                    role="dialog"
                    aria-label="Citation details"
                    className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 transform rounded-md border border-border-light bg-parchment p-3 text-sm text-text-primary shadow-lg sm:w-80"
                    style={{
                        animation: "fadeIn 0.2s ease-out forwards",
                    }}
                >
                    {/* Arrow */}
                    <div className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 transform border-b border-r border-border-light bg-parchment"></div>

                    <div
                        className="relative z-10 font-[family-name:var(--font-source-serif)] leading-snug"
                        dangerouslySetInnerHTML={{ __html: citationText }}
                    />
                </div>
            )}
        </span>
    );
}
