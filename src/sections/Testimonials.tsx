"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section id="testimonials" className="section bg-ink-50">
      <div className="container">
        <SectionHeading
          eyebrow="Customer Success Stories"
          title={<>Loved by <span className="text-gradient">thousands of households</span></>}
          subtitle="Real customers who found a faster, cheaper, better-fit plan with Internet Services Pro."
        />

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
            className="!pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name} className="h-auto">
                <figure className="card flex h-full flex-col p-7">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Icon key={i} name="star" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-ink-700">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-100 pt-5">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-gradient font-bold text-white">
                      {t.name.charAt(0)}
                    </span>
                    <div>
                      <p className="font-bold text-ink-900">{t.name}</p>
                      <p className="text-xs text-ink-500">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          background: #1761d9;
          opacity: 0.35;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 22px;
          border-radius: 999px;
          background: linear-gradient(90deg, #1761d9, #2eb84e);
        }
      `}</style>
    </section>
  );
}
