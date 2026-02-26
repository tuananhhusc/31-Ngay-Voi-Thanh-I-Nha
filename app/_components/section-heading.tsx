interface SectionHeadingProps {
  id: string;
  children: React.ReactNode;
  level?: 1 | 2;
}

export function SectionHeading({
  id,
  children,
  level = 1,
}: SectionHeadingProps) {
  if (level === 2) {
    return (
      <h3
        id={id}
        className="scroll-mt-24 mb-4 mt-10 font-[family-name:var(--font-lora)] text-lg font-semibold text-accent-navy md:text-xl"
      >
        {children}
      </h3>
    );
  }

  return (
    <h2
      id={id}
      className="scroll-mt-24 mb-6 mt-16 first:mt-0 font-[family-name:var(--font-lora)] text-2xl font-bold text-accent-navy md:text-3xl"
    >
      <span className="mr-3 inline-block text-accent-gold">&#10013;</span>
      {children}
    </h2>
  );
}
