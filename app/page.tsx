import { HeroSection } from "./_components/hero-section";
import { TableOfContents } from "./_components/table-of-contents";
import { ContentRenderer } from "./_components/content-renderer";
import { PrayerForm } from "./_components/prayer-form";
import { Footer } from "./_components/footer";
import { MobileTocButton } from "./_components/mobile-toc-button";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />

        <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[280px_1fr] md:gap-8 px-4 md:px-6 py-8 md:py-12">
          <TableOfContents />
          <ContentRenderer />
        </div>

        <PrayerForm />
      </main>

      <Footer />
      <MobileTocButton />
    </>
  );
}
