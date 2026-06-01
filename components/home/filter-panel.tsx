"use client";

import { filterOptions } from "@/lib/data/site-content";

export function FilterPanel() {
  return (
    <aside className="glass h-fit rounded-2xl p-4 lg:sticky lg:top-24">
      <h2 className="mb-4 text-sm uppercase tracking-[0.25em] text-white/70">Filters</h2>
      <div className="space-y-4 text-sm text-white/80">
        <section>
          <p className="mb-2 text-[#C9A84C]">Categories</p>
          <div className="flex flex-wrap gap-2">
            {filterOptions.categories.map((item) => (
              <button key={item} className="rounded-full border border-white/15 px-3 py-1 text-xs hover:border-[#C9A84C]">
                {item}
              </button>
            ))}
          </div>
        </section>
        <section>
          <p className="mb-2 text-[#C9A84C]">Sizes</p>
          <div className="flex gap-2">
            {filterOptions.sizes.map((size) => (
              <button key={size} className="rounded-md border border-white/15 px-3 py-1 text-xs hover:border-[#C9A84C]">
                {size}
              </button>
            ))}
          </div>
        </section>
        <section>
          <p className="mb-2 text-[#C9A84C]">Colors</p>
          <div className="flex flex-wrap gap-2">
            {filterOptions.colors.map((color) => (
              <span key={color} className="rounded-full border border-white/15 px-3 py-1 text-xs">
                {color}
              </span>
            ))}
          </div>
        </section>
        <section>
          <p className="mb-2 text-[#C9A84C]">Price Range</p>
          <input type="range" min={150} max={2500} className="w-full accent-[#C9A84C]" />
        </section>
        <section>
          <p className="mb-2 text-[#C9A84C]">Material</p>
          <select className="w-full rounded-md border border-white/15 bg-black/60 px-3 py-2">
            {filterOptions.materials.map((material) => (
              <option key={material}>{material}</option>
            ))}
          </select>
        </section>
      </div>
    </aside>
  );
}
