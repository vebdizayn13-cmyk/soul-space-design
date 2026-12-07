import React from 'react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {
  CLIENT_REVIEWS,
  STUDIO_INFO,
  STUDIO_MEDIA,
} from '../data/studioData';
import { StudioLogo } from './StudioLogo';

interface ReviewsAndFooterSectionProps {
  onOpenAudit: (presetNote?: string) => void;
}

export const ReviewsAndFooterSection: React.FC<ReviewsAndFooterSectionProps> = ({
  onOpenAudit,
}) => {
  return (
    <>
      {/* Verified Google Reviews 5.0 ★ */}
      <section
        id="reviews"
        className="relative border-b border-white/10 py-20 sm:py-24 lg:pl-14"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <span className="text-[11px] tracking-[0.24em] text-[#C9B38C] uppercase">
                04 / Репутація та довіра
              </span>
              <h2 className="font-display mt-3 text-2xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase sm:text-3xl">
                5.0 ★ · {STUDIO_INFO.reviewsCount} відгуків клієнтів у Google
              </h2>
            </div>

            <a
              href={STUDIO_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-2.5 text-xs tracking-[0.14em] text-[#ECEAE4] uppercase transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
            >
              <span>Перевірити на Google Картах</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between border border-white/10 bg-[#1B2F25]/55 p-6 transition-colors hover:border-[#C9B38C]/40"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C9B38C]" aria-label="Оцінка 5 з 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#ECEAE4]/90">
                    «{review.text}»
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="text-xs font-medium text-[#ECEAE4]">{review.author}</div>
                  <div className="mt-1 text-[11px] text-[#9EB0A5]">
                    {review.projectType} · {review.meta}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Full-width architectural consultation CTA card */}
          <div className="mt-14">
            <div className="group relative overflow-hidden border border-white/15 bg-[#111E18]">
              <img
                src={STUDIO_MEDIA.aboutDetailRight}
                alt="Консультація у студії Soul-Space-Design"
                className="absolute inset-0 h-full w-full object-cover opacity-25 transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#111E18] via-[#111E18]/85 to-[#111E18]/55" />

              <div className="relative z-10 flex flex-col justify-between gap-6 p-7 sm:p-10 lg:flex-row lg:items-center">
                <div>
                  <span className="text-[10px] tracking-[0.22em] text-[#C9B38C] uppercase">
                    Contact Us · Київ та світ
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-light tracking-[0.08em] text-[#ECEAE4] uppercase sm:text-3xl">
                    Обговорити проєкт
                  </h3>
                  <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#ECEAE4]/80 sm:text-sm">
                    Завітайте на консультацію до нашої студії або призначте онлайн-зустріч.
                    Покажемо приклади робочих альбомів креслень і розрахуємо реалізацію під ваш об’єкт.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenAudit('Запис на консультацію у студії або онлайн')}
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2 bg-[#C9B38C] px-6 text-xs font-semibold tracking-[0.14em] text-[#111E18] uppercase transition-colors hover:bg-[#DAC7A4]"
                  >
                    <span>Залишити заявку</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex min-h-12 items-center gap-2 border border-white/25 px-5 text-xs tracking-[0.1em] text-[#ECEAE4] transition-colors hover:border-[#C9B38C]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C9B38C]" />
                    <span>{STUDIO_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact architectural footer matching reference */}
      <footer className="bg-[#111E18] py-12 lg:pl-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <StudioLogo compact />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#9EB0A5]">
                Індивідуальний дизайн житлових і комерційних інтер’єрів у Києві та в будь-якому
                куточку світу.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:col-span-6">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
                  <Phone className="h-3 w-3" />
                  <span>Телефон</span>
                </div>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="mt-2 block text-xs text-[#ECEAE4] hover:text-[#C9B38C]"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
                <span className="mt-1 block text-[11px] text-[#9EB0A5]">
                  Telegram · Viber · Дзвінок
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
                  <Clock className="h-3 w-3" />
                  <span>Графік</span>
                </div>
                <div className="mt-2 text-xs text-[#ECEAE4]">{STUDIO_INFO.hours}</div>
                <div className="mt-1 text-[11px] text-[#9EB0A5]">
                  Google: {STUDIO_INFO.rating} ★ ({STUDIO_INFO.reviewsCount} відгуків)
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
                  <MapPin className="h-3 w-3" />
                  <span>Адреса</span>
                </div>
                <a
                  href={STUDIO_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-xs text-[#ECEAE4] hover:text-[#C9B38C]"
                >
                  {STUDIO_INFO.address}
                </a>
                <span className="mt-1 block text-[11px] text-[#9EB0A5]">
                  {STUDIO_INFO.districtNote}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 md:col-span-2 md:justify-end">
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#ECEAE4]/80 transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={STUDIO_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#ECEAE4]/80 transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={STUDIO_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Google Maps"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#ECEAE4]/80 transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-[#9EB0A5]/80">
            <span>© {new Date().getFullYear()} Soul-Space-Design. Усі права захищено.</span>
            <span>Київ · Проєктування · 3D-візуалізація · Ремонт під ключ</span>
          </div>
        </div>
      </footer>
    </>
  );
};
