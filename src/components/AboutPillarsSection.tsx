import React from 'react';
import { ArrowRight, Compass, Cpu, FileSpreadsheet, KeyRound } from 'lucide-react';
import { STUDIO_MEDIA } from '../data/studioData';

interface AboutPillarsSectionProps {
  onOpenAudit: (presetNote?: string) => void;
}

const PILLARS = [
  {
    icon: Compass,
    title: 'Ергономіка та планування',
    text: 'Кілька сценаріїв зонування під ритм вашої родини чи бізнесу до старту робіт.',
  },
  {
    icon: Cpu,
    title: 'Інженерія та мікроклімат',
    text: 'Вентиляція, чисте повітря, кондиціонування й акустика без маркетингових міфів.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Детальна документація',
    text: 'Креслення, що знімають запитання у будівельників і захищають від перевитрат.',
  },
  {
    icon: KeyRound,
    title: 'Супровід і під ключ',
    text: 'Комплектація матеріалів, техніки, дверей, освітлення, арту та контроль ремонту.',
  },
];

export const AboutPillarsSection: React.FC<AboutPillarsSectionProps> = ({ onOpenAudit }) => {
  return (
    <section
      id="about"
      className="relative border-b border-white/10 py-20 sm:py-28 lg:pl-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: split-slice portrait composition with two distinct interior shots */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="overflow-hidden border border-white/10 bg-[#111E18]">
                <img
                  src={STUDIO_MEDIA.aboutDetailLeft}
                  alt="Тактильні матеріали інтер’єру — базальтовий камінь, шкіра та вовна"
                  className="h-[290px] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03] sm:h-[360px]"
                />
              </div>
              <div className="mt-10 overflow-hidden border border-white/10 bg-[#111E18]">
                <img
                  src={STUDIO_MEDIA.aboutDetailRight}
                  alt="Деталь спальні з геометричним оздобленням стіни та оксамитовим узголів’ям"
                  className="h-[290px] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03] sm:h-[360px]"
                />
              </div>
            </div>

            {/* Circular rotating studio seal matching reference */}
            <div
              className="pointer-events-none absolute -bottom-7 left-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#C9B38C]/35 bg-[#16271F]/90 backdrop-blur-sm sm:left-10"
              aria-hidden="true"
            >
              <svg viewBox="0 0 100 100" className="spin-slow h-20 w-20 text-[#C9B38C]/80">
                <defs>
                  <path
                    id="soulCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text fill="currentColor" fontSize="8.5" letterSpacing="2.8">
                  <textPath href="#soulCircle">SOUL · SPACE · DESIGN · KYIV ·</textPath>
                </text>
              </svg>
              <span className="font-display absolute text-[11px] tracking-[0.2em] text-[#ECEAE4]">
                5.0★
              </span>
            </div>
          </div>

          {/* Right column: editorial statement + 4 geometric architectural pillars */}
          <div className="lg:col-span-7">
            <span className="text-[11px] tracking-[0.24em] text-[#C9B38C] uppercase">
              01 / Філософія Soul-Space-Design
            </span>
            <h2 className="font-display mt-3 text-2xl leading-[1.25] font-light tracking-[0.06em] text-[#ECEAE4] uppercase sm:text-3xl lg:text-[34px]">
              Між красивою ідеєю та реалізацією — сотні технічних рішень
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9EB0A5] sm:text-base">
              Візуалізація допомагає побачити майбутній інтер’єр, але саме креслення й інженерія
              перетворюють його на реальність без помилок, зайвих витрат і переробок. Ми
              проєктуємо простори, в яких колір задає характер, світло підкреслює архітектуру, а
              кожна деталь працює щодня.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="group flex flex-col">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center border border-white/15 bg-[#1E3329]/60 text-[#C9B38C] transition-colors group-hover:border-[#C9B38C]">
                      <Icon className="h-5 w-5 stroke-[1.3]" />
                    </div>
                    <h3 className="font-display text-xs font-medium tracking-[0.1em] text-[#ECEAE4] uppercase">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#9EB0A5]">{pillar.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenAudit('Запит на технічний аудит планування')}
                className="group inline-flex cursor-pointer items-center gap-3 border-b border-[#C9B38C]/60 pb-1.5 text-xs tracking-[0.18em] text-[#ECEAE4] uppercase transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
              >
                <span>Замовити аудит планування до старту ремонту</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
