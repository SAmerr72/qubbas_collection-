import { CurvedCarousel } from "@/components/home/curved-carousel";
import { FilterPanel } from "@/components/home/filter-panel";
import { FloatingProductCards } from "@/components/home/floating-product-cards";
import { HeroBrandTitle } from "@/components/home/hero-brand-title";
import { MannequinHero } from "@/components/home/mannequin-hero";

export function HomeShell() {
  return (
    <div className="luxury-shell">
      <section className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <FilterPanel />
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-4 md:p-6">
          <div className="mb-5 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-white/55">Luxury Women&apos;s Fashion</p>
            <HeroBrandTitle />
            <p className="mt-3 max-w-xl text-sm text-white/70 md:text-base">
              Editorial couture for modern women with immersive 3D storytelling, premium motion, and handcrafted silhouettes.
            </p>
          </div>
          <MannequinHero />
          <FloatingProductCards />
          <CurvedCarousel />
        </div>
      </section>
    </div>
  );
}
