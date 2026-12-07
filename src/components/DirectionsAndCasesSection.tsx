import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Layers, Sparkles } from 'lucide-react';
import {
  CORE_DIRECTIONS,
  PORTFOLIO_CASES,
  PortfolioCase,
  SERVICE_CATEGORIES,
} from '../data/studioData';

interface DirectionsAndCasesSectionProps {
  onSelectCase: (caseItem: PortfolioCase) => void;
  onOpenAudit: (presetNote?: string) => void;
}

export const DirectionsAndCasesSection: React.FC<DirectionsAndCasesSectionProps> = ({
  onSelectCase,
  onOpenAudit,
}) => {
  const [activeDirectionId, setActiveDirectionId] = useState<string>(CORE_DIRECTIONS[1].id);
  const [showAllServices, setShowAllServices] = useState(false);

  const activeDirection =
    CORE_DIRECTIONS.find((d) => d.id === activeDirectionId) ?? CORE_DIRECTIONS[1];

  return (
    <section
      id="directions"
      className="relative border-b border-white/10 py-20 sm:py-28 lg:pl-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Reference-faithful photo-backed 3-column overlapping band */}
        <div className="relative overflow-hidden border border-white/10 bg-[#111E18]">
          <div className="relative min-h-[430px] sm:min-h-[480px]">
            <img
              key={activeDirection.image}
              src={activeDirection.image}
              alt={activeDirection.title}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-all duration-700"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#111E18]/95 via-[#16271F]/70 to-[#16271F]/45"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-end lg:p-14">
              {/* Left editorial title matching "WE LIVE IN THE DETAILS" */}
              <div className="lg:col-span-4 lg:pb-6">
                <span className="text-[11px] tracking-[0.24em] text-[#C9B38C] uppercase">
                  02 / Напрями та реалізація
                </span>
                <h2 className="font-display mt-3 text-3xl leading-[1.15] font-light tracking-[0.08em] text-[#ECEAE4] uppercase sm:text-4xl">
                  Ми живемо
                  <br />в деталях
                </h2>
                <p className="mt-3 text-xs tracking-[0.16em] text-[#9EB0A5] uppercase">
                  {activeDirection.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => {
                      const found = PORTFOLIO_CASES.find(
                        (c) => c.id === activeDirection.caseId,
                      );
                      if (found) onSelectCase(found);
                    }}
                    className="group inline-flex cursor-pointer items-center gap-2 border-b border-white/30 pb-1 text-[11px] tracking-[0.18em] text-[#ECEAE4] uppercase transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
                  >
                    <span>Відкрити кейс</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowAllServices((v) => !v)}
                    className="inline-flex cursor-pointer items-center gap-1.5 border-b border-white/20 pb-1 text-[11px] tracking-[0.18em] text-[#9EB0A5] uppercase transition-colors hover:border-[#C9B38C] hover:text-[#ECEAE4]"
                  >
                    <span>Усі послуги (36)</span>
                    {showAllServices ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Right 3 numbered cards with active elevated solid deep emerald state */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
                {CORE_DIRECTIONS.map((dir) => {
                  const isActive = dir.id === activeDirection.id;
                  return (
                    <button
                      key={dir.id}
                      type="button"
                      onClick={() => setActiveDirectionId(dir.id)}
                      className={`group flex cursor-pointer flex-col justify-between border p-6 text-left transition-all duration-300 ${
                        isActive
                          ? 'border-[#C9B38C]/60 bg-[#20382C] shadow-2xl lg:-translate-y-4'
                          : 'border-white/15 bg-[#111E18]/75 backdrop-blur-sm hover:border-white/35 hover:bg-[#192D23]/90'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xs tracking-[0.2em] text-[#C9B38C]">
                            {dir.number}
                          </span>
                          <span className="h-px w-8 bg-white/25 transition-all group-hover:w-12 group-hover:bg-[#C9B38C]" />
                        </div>

                        <h3 className="font-display mt-5 text-base font-normal tracking-[0.06em] text-[#ECEAE4] uppercase">
                          {dir.title}
                        </h3>
                        <p className="mt-3 text-xs leading-relaxed text-[#ECEAE4]/75">
                          {dir.description}
                        </p>
                      </div>

                      <span className="mt-6 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
                        <span>{isActive ? 'Активний напрям' : 'Обрати напрям'}</span>
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Expandable 36-service full catalog */}
        {showAllServices && (
          <div className="mt-6 border border-white/15 bg-[#111E18] p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Layers className="h-4 w-4 text-[#C9B38C]" />
                <h3 className="font-display text-sm tracking-[0.14em] text-[#ECEAE4] uppercase">
                  Повний спектр послуг Soul-Space-Design
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenAudit('Підбір формату співпраці з каталогу послуг')}
                className="cursor-pointer border border-[#C9B38C]/60 px-4 py-2 text-[11px] tracking-[0.14em] text-[#C9B38C] uppercase transition-colors hover:bg-[#C9B38C] hover:text-[#111E18]"
              >
                Уточнити формат під мій об’єкт
              </button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {SERVICE_CATEGORIES.map((cat) => (
                <div key={cat.group} className="border-l border-white/10 pl-4">
                  <h4 className="font-display text-xs font-medium tracking-[0.12em] text-[#C9B38C] uppercase">
                    {cat.group}
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs text-[#ECEAE4]/80">
                    {cat.items.map((item) => (
                      <li key={item} className="leading-snug">
                        · {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Featured Portfolio Case Studies row */}
        <div className="mt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] tracking-[0.22em] text-[#C9B38C] uppercase">
                Вибрані кейси студії
              </span>
              <h3 className="font-display mt-2 text-xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase sm:text-2xl">
                Реалізовані та технічно пропрацьовані проєкти
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 text-xs text-[#9EB0A5]">
              <Sparkles className="h-3.5 w-3.5 text-[#C9B38C]" />
              Натисніть на кейс, щоб переглянути інженерні деталі
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PORTFOLIO_CASES.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectCase(item)}
                className="group cursor-pointer border border-white/10 bg-[#1B2F25]/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9B38C]/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#111E18]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 border border-white/15 bg-[#111E18]/85 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#C9B38C] uppercase backdrop-blur-sm">
                    {item.area} · {item.location}
                  </div>
                </div>

                <div className="p-6">
                  <span className="text-[10px] tracking-[0.18em] text-[#9EB0A5] uppercase">
                    {item.categoryLabel}
                  </span>
                  <h4 className="font-display mt-2 text-lg font-normal tracking-[0.06em] text-[#ECEAE4] uppercase group-hover:text-[#C9B38C]">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#ECEAE4]/75">
                    {item.shortDesc}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] tracking-[0.15em] text-[#C9B38C] uppercase">
                    <span>{item.duration}</span>
                    <span className="inline-flex items-center gap-1.5">
                      Детальніше
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
