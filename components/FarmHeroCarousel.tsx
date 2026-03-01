"use client"

import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, EffectFade } from "swiper/modules"
import "swiper/css"
import "swiper/css/effect-fade"


export function FarmHeroCarousel() {
    
  return (
    <section id="hero-carousel" className="relative w-full pt-[96px] h-[calc(85vh+96px)]">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 4000 }}
        loop
        className="h-full"
      >
        <SwiperSlide>
          <img
            src="/images/farm-aerial.png"
            className="h-full w-full object-cover"
            alt="Medicinal plant farm aerial view"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="/images/distillation.jpg"
            className="h-full w-full object-cover"
            alt="Botanical distillation process"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="/images/farm-plants.jpg"
            className="h-full w-full object-cover"
            alt="Medicinal plants cultivation"
          />
        </SwiperSlide>
      </Swiper>

      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-black/30" />

      {/* Caption */}
      <div className="absolute inset-0 flex items-center justify-center text-center">
        <h2 className="max-w-4xl text-4xl font-bold tracking-wide text-white md:text-6xl">
          From Sustainable Farms to Pharmaceutical Precision
        </h2>
      </div>

      {/* Scroll indicator */}
    <div className="pointer-events-none absolute bottom-8 left-1/2 z-30 -translate-x-1/2 animate-fade-in">
  <div className="flex flex-col items-center gap-2">
    <span className="text-xs font-semibold uppercase tracking-widest text-white/90">
      Scroll to explore
    </span>
    <div className="h-10 w-px bg-white/70 animate-pulse" />
  </div>
</div>

    </section>
  )
}
