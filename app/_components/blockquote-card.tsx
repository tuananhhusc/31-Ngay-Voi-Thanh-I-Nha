interface BlockquoteCardProps {
  children: React.ReactNode;
  attribution?: string;
}

export function BlockquoteCard({ children, attribution }: BlockquoteCardProps) {
  return (
    <blockquote className="my-8 border-l-4 border-accent-burgundy bg-parchment-dark/60 py-5 pr-6 pl-6 md:pl-8">
      <p className="font-[family-name:var(--font-lora)] text-base leading-relaxed text-text-primary/90 italic md:text-lg">
        {children}
      </p>
      {attribution && (
        <footer className="mt-3 text-sm text-text-secondary">
          &mdash; {attribution}
        </footer>
      )}
    </blockquote>
  );
}
