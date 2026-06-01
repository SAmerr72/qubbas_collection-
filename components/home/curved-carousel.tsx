"use client";

import "swiper/css";
import "swiper/css/effect-coverflow";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { products } from "@/lib/data/site-content";

export function CurvedCarousel() {
  return (
    <section className="mt-8 rounded-[2rem] border border-white/10 bg-black/30 p-4 md:p-6">
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/55">Curated Edit</p>
      <Swiper
        modules={[Autoplay, EffectCoverflow]}
        effect="coverflow"
        centeredSlides
        loop
        speed={900}
        grabCursor
        autoplay={{ delay: 2800, disableOnInteraction: false }}
        coverflowEffect={{ rotate: 0, stretch: 0, depth: 110, modifier: 1.25, slideShadows: false }}
        breakpoints={{
          0: { slidesPerView: 1.25 },
          768: { slidesPerView: 2.2 },
          1200: { slidesPerView: 3.2 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <article className="glass h-48 rounded-2xl p-4">
              <div className="mb-3 h-24 rounded-xl bg-gradient-to-br from-[#1c1c1c] via-[#111] to-[#0d0d0d]" />
              <p className="text-sm text-[#F7F4EE]">{product.name}</p>
              <p className="text-sm text-[#C9A84C]">${product.price}</p>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
