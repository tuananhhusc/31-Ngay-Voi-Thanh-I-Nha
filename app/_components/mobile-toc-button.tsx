"use client";

import { useState, useCallback, useEffect } from "react";
import { tocItems } from "../_lib/sections";
import type { TocItem } from "../_lib/types";

export function MobileTocButton() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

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

  const toggleGroup = useCallback((id: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const scrollTo = useCallback(
    (id: string) => {
      setOpen(false);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    },
    []
  );

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-accent-navy text-white shadow-lg transition-transform hover:scale-105 lg:hidden"
        aria-label="Mở mục lục"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h7"
          />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-72 overflow-y-auto bg-parchment p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                Mục lục
              </p>
              <button
                onClick={() => setOpen(false)}
                className="text-text-secondary hover:text-accent-navy"
                aria-label="Đóng mục lục"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <ul className="space-y-1 border-l border-border-light">
              {tocItems.map((item) => (
                <MobileTocEntry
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
        </div>
      )}
    </>
  );
}

function MobileTocEntry({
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
          else onScrollTo(item.id);
        }}
        className={`
          flex w-full items-center gap-2 border-l-2 -ml-px px-4 py-2 text-left text-sm transition-colors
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
                  block w-full border-l-2 -ml-px px-4 py-1.5 text-left text-xs transition-colors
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
