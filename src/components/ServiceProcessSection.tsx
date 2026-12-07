import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Eye,
  FileCode2,
  Hammer,
  Hexagon,
} from 'lucide-react';
import { PROCESS_STEPS, STUDIO_MEDIA } from '../data/studioData';

interface ServiceProcessSectionProps {
  onOpenAudit: (presetNote?: string) => void;
}

const STEP_ICONS = {
  blueprint: Compass,
  vision: Eye,
  docs: FileCode2,
  turnkey: Hammer,
};

export const ServiceProcessSection: React.FC<ServiceProcessSectionProps> = ({
  onOpenAudit,
}) => {
  const [activeIndex, setActiveIndex] = useState(1); // Starts on 02/04 matching reference visual rhythm
  const current = PROCESS_STEPS[activeIndex];
  const CurrentIcon = STEP_ICONS[current.iconType];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROCESS_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PROCESS_STEPS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="process"
      className="relative border-b border-white/10 py-20 sm:py-28 lg:pl-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Studio blueprint & materials photo matching the reference layout */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-white/10 bg-[#111E18]">
              <img
                src={STUDIO_MEDIA.processStudio}
                alt="Архітектурні креслення та палітра матеріалів у студії Soul-Space-Design"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Middle: Vertical label + geometric hexagon emblem from the reference */}
          <div className="flex items-center justify-between gap-4 border-y border-white/10 py-4 lg:col-span-2 lg:flex-col lg:justify-center lg:border-x lg:border-y-0 lg:py-10">
            <div className="flex items-center gap-4 lg:flex-col">
              <span className="font-display text-xs tracking-[0.26em] text-[#ECEAE4] uppercase lg:writing-vertical">
                SERVICE PROCESS
              </span>
              <span className="text-[11px] tracking-[0.2em] text-[#9EB0A5] uppercase lg:writing-vertical">
                Етапи роботи
              </span>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9B38C]/35 text-[#C9B38C] lg:mt-6">
              <Hexagon className="h-6 w-6 stroke-[1.2]" />
            </div>
          </div>

          {/* Right: Interactive 01/04 .. 04/04 workflow detail & icon selector */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <button
                type="button"
                onClick={() => onOpenAudit(`Консультація щодо етапу: ${current.title}`)}
                className="inline-flex cursor-pointer items-center gap-2 text-[11px] tracking-[0.2em] text-[#C9B38C] uppercase transition-colors hover:text-[#ECEAE4]"
              >
                <span>Замовити етап</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-4">
                <span className="font-display text-xs tracking-[0.2em] text-[#ECEAE4]">
                  {current.step} / 0{PROCESS_STEPS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Попередній етап"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/15 text-[#ECEAE4] transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Наступний етап"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/15 text-[#ECEAE4] transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active step content */}
            <div className="mt-7 min-h-[210px]">
              <div className="flex items-center gap-3 text-[#C9B38C]">
                <CurrentIcon className="h-5 w-5 stroke-[1.4]" />
                <span className="text-[11px] tracking-[0.2em] uppercase">{current.subtitle}</span>
              </div>

              <h2 className="font-display mt-3 text-2xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase">
                {current.step} · {current.title}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#9EB0A5]">
                {current.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {current.deliverables.map((item) => (
                  <span
                    key={item}
                    className="border border-white/15 bg-[#1B2F25]/80 px-3 py-1.5 text-[11px] text-[#ECEAE4]/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* 4 clickable step icons row matching reference */}
            <div className="mt-8 grid grid-cols-4 gap-2 border-t border-white/10 pt-6">
              {PROCESS_STEPS.map((step, index) => {
                const Icon = STEP_ICONS[step.iconType];
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`flex cursor-pointer flex-col items-center gap-2 border p-3 text-center transition-all ${
                      isSelected
                        ? 'border-[#C9B38C] bg-[#20382C] text-[#ECEAE4]'
                        : 'border-white/10 bg-transparent text-[#9EB0A5] hover:border-white/25 hover:text-[#ECEAE4]'
                    }`}
                  >
                    <Icon className="h-4 w-4 stroke-[1.4]" />
                    <span className="text-[10px] tracking-[0.14em] uppercase">{step.step}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
