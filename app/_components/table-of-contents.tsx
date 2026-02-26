"use client";

import { useEffect, useState, useCallback } from "react";
import { tocItems } from "../_lib/sections";
import type { TocItem } from "../_lib/types";

export function TableOfContents() {
  const [activeId, setActiveId] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  useEffect(() => {
    const allIds: string[] = [];
    tocItems.forEach((item) => {
      allIds.push(item.id);
      item.children?.forEach((child) => allIds.push(child.id));
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    allIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    for (const item of tocItems) {
      if (item.children?.some((c) => c.id === activeId)) {
        setExpandedGroups((prev) => new Set(prev).add(item.id));
        break;
      }
    }
  }, [activeId]);

  const toggleGroup = useCallback((id: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <nav className="hidden lg:block">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-6 pb-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-secondary">
          Mục lục
        </p>
        <ul className="space-y-1 border-l border-border-light">
          {tocItems.map((item) => (
            <TocEntry
              key={item.id}
              item={item}
              activeId={activeId}
              expandedGroups={expandedGroups}
              onToggle={toggleGroup}
              onScrollTo={scrollTo}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}

function TocEntry({
  item,
  activeId,
  expandedGroups,
  onToggle,
  onScrollTo,
}: {
  item: TocItem;
  activeId: string;
  expandedGroups: Set<string>;
  onToggle: (id: string) => void;
  onScrollTo: (id: string) => void;
}) {
  const isActive = activeId === item.id;
  const hasChildren = !!item.children?.length;
  const isExpanded = expandedGroups.has(item.id);
  const childActive = item.children?.some((c) => c.id === activeId);

  return (
    <li>
      <button
        onClick={() => {
          if (hasChildren) onToggle(item.id);
          onScrollTo(item.id);
        }}
        className={`
          flex w-full items-center gap-2 border-l-2 -ml-px px-4 py-1.5 text-left text-sm transition-colors
          ${isActive || childActive
            ? "border-accent-burgundy text-accent-burgundy font-bold bg-accent-burgundy/5"
            : "border-transparent text-text-secondary hover:text-accent-navy hover:border-accent-burgundy/30"
          }
        `}
      >
        {hasChildren && (
          <svg
            className={`h-3 w-3 shrink-0 transition-transform ${isExpanded ? "rotate-90" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        )}
        <span className="leading-snug">{item.label}</span>
      </button>

      {hasChildren && isExpanded && (
        <ul className="ml-4 space-y-0.5 border-l border-border-light/60">
          {item.children!.map((child) => (
            <li key={child.id}>
              <button
                onClick={() => onScrollTo(child.id)}
                className={`
                  block w-full border-l-2 -ml-px px-4 py-1 text-left text-xs transition-colors
                  ${activeId === child.id
                    ? "border-accent-gold text-accent-navy font-semibold bg-accent-gold/5"
                    : "border-transparent text-text-secondary/70 hover:text-accent-burgundy hover:border-accent-burgundy/30"
                  }
                `}
              >
                {child.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
