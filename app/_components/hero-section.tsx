export function HeroSection() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-accent-navy via-accent-navy-light to-accent-navy">
      <div className="absolute inset-0 opacity-[0.07]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.15) 1px, transparent 1px),
                              radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 py-20 md:py-28 lg:py-32 text-center">


        <div className="mx-auto mb-8 flex items-center justify-center gap-4">
          <span className="block h-px w-12 bg-accent-gold/50" />
          <span className="text-accent-gold text-lg">&#10013;</span>
          <span className="block h-px w-12 bg-accent-gold/50" />
        </div>

        <h1 className="font-[family-name:var(--font-lora)] text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
          31 Ngày Với
          <br />
          <span className="text-accent-gold-light">Thánh I-Nhã</span>
        </h1>

        <div className="mx-auto mt-8 mb-10 flex items-center justify-center gap-4">
          <span className="block h-px w-16 bg-white/20" />
          <span className="block h-1.5 w-1.5 rounded-full bg-accent-gold" />
          <span className="block h-px w-16 bg-white/20" />
        </div>

        <p className="mx-auto max-w-2xl font-[family-name:var(--font-lora)] text-lg leading-relaxed text-white/80 md:text-xl">
          Một khoảng lặng thiêng liêng giữa nhịp sống vội vã. Báo cáo này là lời
          mời gọi chiêm niệm về chiều sâu thần học, động lực tâm lý và hành trình
          chuyển hóa nội tâm từ chương trình “31 Ngày Với Thánh I-Nhã”.
        </p>



        <div className="mt-10 animate-bounce text-white/30">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </header>
  );
}

