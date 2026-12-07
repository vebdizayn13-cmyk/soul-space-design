import React from 'react';
import { ArrowRight, Calculator, ShieldCheck, Star } from 'lucide-react';
import { STUDIO_INFO, STUDIO_MEDIA } from '../data/studioData';

interface HeroSectionProps {
  onOpenAudit: (presetNote?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenAudit }) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pl-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="relative">
          {/* Offset architectural photograph matching the reference composition */}
          <div className="relative ml-auto w-full lg:w-[88%]">
            <div className="relative aspect-[4/3] overflow-hidden border border-white/10 sm:aspect-[16/10] lg:aspect-[16/8.6]">
              <img
                src={STUDIO_MEDIA.heroLiving}
                alt="Інтер’єр вітальні від Soul-Space-Design з мармуровою стіною, бронзовим дзеркалом і м’яким світлом"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.015]"
              />
              {/* Editorial gradient scrim ensuring effortless contrast for overlaid typography */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#16271F]/95 via-[#16271F]/65 to-[#16271F]/15"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#16271F] via-transparent to-[#16271F]/25 lg:hidden"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Left-aligned overlaid architectural copy block */}
          <div className="relative z-10 -mt-20 max-w-2xl bg-[#16271F]/90 p-6 backdrop-blur-sm sm:-mt-32 sm:p-8 lg:absolute lg:top-1/2 lg:left-0 lg:mt-0 lg:-translate-y-1/2 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-[11px] tracking-[0.22em] text-[#C9B38C] uppercase">
              <span>Київ та світ · Commercial & Residential</span>
              <span className="hidden h-3 w-px bg-white/25 sm:inline-block" />
              <span className="inline-flex items-center gap-1 text-[#ECEAE4]">
                <Star className="h-3 w-3 fill-[#C9B38C] text-[#C9B38C]" />
                {STUDIO_INFO.rating} ({STUDIO_INFO.reviewsCount} відгуків Google)
              </span>
            </div>

            <h1 className="font-display text-3xl leading-[1.15] font-light tracking-[0.06em] text-[#ECEAE4] uppercase sm:text-4xl lg:text-[46px]">
              Простори з душею,
              <br />
              <span className="text-[#C9B38C]">продумані до креслень</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#ECEAE4]/85 sm:text-base">
              Проєктуємо та реалізуємо під ключ квартири, приватні будинки, ресторани,
              фітнес-клуби та офіси. Поєднуємо естетику, точну інженерію й робочу документацію,
              щоб ви не втрачали бюджет на переробках.
            </p>

            {/* Primary conversion actions (strictly 2 clear actions) */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#calculator"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#C9B38C] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#111E18] uppercase transition-all hover:bg-[#DAC7A4]"
              >
                <Calculator className="h-4 w-4" />
                <span>Розрахувати вартість</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenAudit('Аудит планування з першого екрану')}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 border border-[#ECEAE4]/35 bg-[#16271F]/70 px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#ECEAE4] uppercase transition-all hover:border-[#C9B38C] hover:text-[#C9B38C]"
              >
                <ShieldCheck className="h-4 w-4 text-[#C9B38C]" />
                <span>Аудит планування</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Compact verified trust line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-white/15 pt-5 text-xs text-[#9EB0A5]">
              <span>36+ напрямів робіт під ключ</span>
              <span>Instagram {STUDIO_INFO.instagramFollowers} підписників</span>
              <span>Офіс: вул. Провіантська, 4/6</span>
            </div>
          </div>

          {/* Right-edge architectural scroll marker matching reference */}
          <a
            href="#about"
            className="mt-8 hidden items-center gap-3 text-[10px] tracking-[0.25em] text-[#9EB0A5] uppercase transition-colors hover:text-[#ECEAE4] lg:absolute lg:right-0 lg:-bottom-10 lg:mt-0 lg:flex"
          >
            <span>01 / ФІЛОСОФІЯ СТУДІЇ</span>
            <span className="h-px w-10 bg-white/30" />
          </a>
        </div>
      </div>
    </section>
  );
};
