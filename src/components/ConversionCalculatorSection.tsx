import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  FileCheck2,
  Send,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { CALCULATOR_PACKAGES, OBJECT_TYPES } from '../data/studioData';

interface ConversionCalculatorSectionProps {
  onOpenAudit: (presetNote?: string) => void;
}

type MessengerOption = 'Telegram' | 'Viber' | 'Дзвінок';

export const ConversionCalculatorSection: React.FC<ConversionCalculatorSectionProps> = ({
  onOpenAudit,
}) => {
  const [objectTypeId, setObjectTypeId] = useState<string>(OBJECT_TYPES[0].id);
  const [area, setArea] = useState<number>(92);
  const [packageId, setPackageId] = useState<string>(CALCULATOR_PACKAGES[1].id);
  const [condition, setCondition] = useState<'new' | 'secondary'>('new');
  const [messenger, setMessenger] = useState<MessengerOption>('Telegram');
  const [contactInput, setContactInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const selectedObject =
    OBJECT_TYPES.find((o) => o.id === objectTypeId) ?? OBJECT_TYPES[0];
  const selectedPackage =
    CALCULATOR_PACKAGES.find((p) => p.id === packageId) ?? CALCULATOR_PACKAGES[1];

  const estimate = useMemo(() => {
    const condFactor = condition === 'secondary' ? 1.08 : 1;
    const rate = Math.round(selectedPackage.pricePerSqm * selectedObject.multiplier * condFactor);
    const totalUsd = rate * area;
    const minWeeks = selectedPackage.weeksBase + (area > 120 ? 2 : 0);
    const maxWeeks = minWeeks + 2;
    return {
      rate,
      totalUsd,
      timeline: `${minWeeks}–${maxWeeks} тижнів`,
    };
  }, [area, condition, selectedObject, selectedPackage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactInput.trim().length < 5) {
      setErrorMsg('Вкажіть номер телефону або @username у Telegram для розрахунку.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section
      id="calculator"
      className="relative border-b border-white/10 py-20 sm:py-28 lg:pl-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] tracking-[0.24em] text-[#C9B38C] uppercase">
              03 / Інтерактивний розрахунок та аудит
            </span>
            <h2 className="font-display mt-3 text-2xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase sm:text-3xl lg:text-[34px]">
              Прорахуйте вартість і терміни проєкту за 30 секунд
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#9EB0A5] sm:text-sm">
            Оберіть тип об’єкта, площу та глибину реалізації — отримайте орієнтир бюджету
            проєктування й персональний чек-лист інженерних ризиків.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 8 cols: 3-Step Cost & Timeline Calculator */}
          <div className="border border-white/15 bg-[#111E18] p-6 sm:p-9 lg:col-span-8">
            {/* Step 1: Object Type & State */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-xs tracking-[0.18em] text-[#C9B38C] uppercase">
                  Крок 01 · Тип об’єкта та стан
                </span>
                <div className="flex items-center gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setCondition('new')}
                    className={`cursor-pointer border px-3 py-1 transition-colors ${
                      condition === 'new'
                        ? 'border-[#C9B38C] bg-[#C9B38C]/15 text-[#ECEAE4]'
                        : 'border-white/15 text-[#9EB0A5] hover:border-white/30'
                    }`}
                  >
                    Новобудова
                  </button>
                  <button
                    type="button"
                    onClick={() => setCondition('secondary')}
                    className={`cursor-pointer border px-3 py-1 transition-colors ${
                      condition === 'secondary'
                        ? 'border-[#C9B38C] bg-[#C9B38C]/15 text-[#ECEAE4]'
                        : 'border-white/15 text-[#9EB0A5] hover:border-white/30'
                    }`}
                  >
                    Вторинний фонд / Реконструкція
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {OBJECT_TYPES.map((type) => {
                  const active = type.id === objectTypeId;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => {
                        setObjectTypeId(type.id);
                        setSubmitted(false);
                      }}
                      className={`min-h-11 cursor-pointer border px-3.5 py-2.5 text-left text-xs transition-all ${
                        active
                          ? 'border-[#C9B38C] bg-[#20382C] text-[#ECEAE4]'
                          : 'border-white/15 bg-[#16271F]/60 text-[#9EB0A5] hover:border-white/35 hover:text-[#ECEAE4]'
                      }`}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Area Slider */}
            <div className="mt-8 border-t border-white/10 pt-7">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="area-range"
                  className="font-display text-xs tracking-[0.18em] text-[#C9B38C] uppercase"
                >
                  Крок 02 · Орієнтовна площа
                </label>
                <span className="font-display text-2xl font-light text-[#ECEAE4]">
                  {area} <span className="text-sm text-[#9EB0A5]">м²</span>
                </span>
              </div>

              <input
                id="area-range"
                type="range"
                min={30}
                max={450}
                step={2}
                value={area}
                onChange={(e) => {
                  setArea(Number(e.target.value));
                  setSubmitted(false);
                }}
                className="studio-range mt-5"
              />

              <div className="mt-4 flex flex-wrap gap-2">
                {[48, 85, 120, 220, 380].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setArea(preset);
                      setSubmitted(false);
                    }}
                    className={`cursor-pointer border px-3 py-1 text-[11px] transition-colors ${
                      area === preset
                        ? 'border-[#C9B38C] bg-[#C9B38C]/15 text-[#ECEAE4]'
                        : 'border-white/10 text-[#9EB0A5] hover:border-white/30'
                    }`}
                  >
                    {preset} м²
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Package */}
            <div className="mt-8 border-t border-white/10 pt-7">
              <span className="font-display text-xs tracking-[0.18em] text-[#C9B38C] uppercase">
                Крок 03 · Формат співпраці
              </span>

              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                {CALCULATOR_PACKAGES.map((pkg) => {
                  const active = pkg.id === packageId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => {
                        setPackageId(pkg.id);
                        setSubmitted(false);
                      }}
                      className={`flex cursor-pointer flex-col justify-between border p-4 text-left transition-all ${
                        active
                          ? 'border-[#C9B38C] bg-[#20382C]'
                          : 'border-white/15 bg-[#16271F]/50 hover:border-white/35'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-medium tracking-[0.06em] text-[#ECEAE4] uppercase">
                            {pkg.name}
                          </span>
                          {active && <Check className="h-4 w-4 shrink-0 text-[#C9B38C]" />}
                        </div>
                        <p className="mt-2 text-[11px] leading-relaxed text-[#9EB0A5]">
                          {pkg.summary}
                        </p>
                      </div>
                      <span className="mt-4 text-xs font-medium text-[#C9B38C]">
                        від ${pkg.pricePerSqm} / м²
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Calculation Result + Inline Lead Capture */}
            <div className="mt-8 border border-[#C9B38C]/35 bg-[#16271F] p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  <span className="text-[10px] tracking-[0.2em] text-[#9EB0A5] uppercase">
                    Попередня оцінка проєктування
                  </span>
                  <div className="mt-1.5 flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-light text-[#ECEAE4]">
                      ${estimate.totalUsd.toLocaleString('uk-UA')}
                    </span>
                    <span className="text-xs text-[#C9B38C]">(~${estimate.rate}/м²)</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-[#9EB0A5]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#C9B38C]" />
                      Термін: {estimate.timeline}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FileCheck2 className="h-3.5 w-3.5 text-[#C9B38C]" />
                      З кресленнями
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7">
                  {submitted ? (
                    <div className="border border-[#C9B38C]/50 bg-[#20382C] p-4 text-xs leading-relaxed text-[#ECEAE4]">
                      <div className="flex items-center gap-2 font-medium text-[#C9B38C]">
                        <Sparkles className="h-4 w-4" />
                        <span>Розрахунок зафіксовано ({area} м² · {selectedPackage.name})</span>
                      </div>
                      <p className="mt-1.5 text-[#ECEAE4]/85">
                        Ми підготуємо детальну кошторисну пропозицію та зв’яжемось у{' '}
                        <strong>{messenger}</strong> за контактом{' '}
                        <strong>{contactInput}</strong> у робочий час (Пн–Сб з 10:00).
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] text-[#9EB0A5]">Куди надіслати кошторис:</span>
                        {(['Telegram', 'Viber', 'Дзвінок'] as MessengerOption[]).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setMessenger(m)}
                            className={`cursor-pointer border px-2.5 py-1 text-[11px] transition-colors ${
                              messenger === m
                                ? 'border-[#C9B38C] bg-[#C9B38C] text-[#111E18] font-medium'
                                : 'border-white/15 text-[#ECEAE4]/80 hover:border-white/35'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-col gap-2.5 sm:flex-row">
                        <label htmlFor="calc-contact" className="sr-only">
                          Телефон або @Telegram
                        </label>
                        <input
                          id="calc-contact"
                          type="text"
                          value={contactInput}
                          onChange={(e) => {
                            setContactInput(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          placeholder="Телефон або @telegram"
                          className="min-h-11 flex-1 border border-white/20 bg-[#111E18] px-3.5 text-sm text-[#ECEAE4] placeholder-[#9EB0A5]/60 focus:border-[#C9B38C] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 bg-[#C9B38C] px-5 text-xs font-semibold tracking-[0.14em] text-[#111E18] uppercase transition-colors hover:bg-[#DAC7A4]"
                        >
                          <Send className="h-3.5 w-3.5" />
                          <span>Отримати кошторис</span>
                        </button>
                      </div>

                      {errorMsg && <p className="text-xs text-[#E8A387]">{errorMsg}</p>}
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 cols: Lead Magnet — Free Technical Floor-Plan Audit */}
          <div className="flex flex-col justify-between border border-[#C9B38C]/35 bg-[#1B2F25] p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="inline-flex items-center gap-2 border border-[#C9B38C]/40 bg-[#111E18]/60 px-3 py-1 text-[10px] tracking-[0.2em] text-[#C9B38C] uppercase">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Безкоштовний аудит планування</span>
              </div>

              <h3 className="font-display mt-5 text-xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase sm:text-2xl">
                Перевірте план забудовника до старту ремонту
              </h3>

              <p className="mt-4 text-xs leading-relaxed text-[#ECEAE4]/80 sm:text-sm">
                Більшість проблем ремонту закладаються ще до першого креслення. Надішліть нам
                план квартири, будинку чи комерційного приміщення — за 24 години вкажемо:
              </p>

              <ul className="mt-6 space-y-3.5 border-t border-white/10 pt-5 text-xs text-[#ECEAE4]/90">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#C9B38C]" />
                  <span>Приховані втрати корисної площі та вузькі прохідні зони</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#C9B38C]" />
                  <span>Ризики щодо стояків, трас вентиляції, кондиціонування й санвузлів</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#C9B38C]" />
                  <span>Точний обсяг робіт і реальний бюджет реалізації під ключ у Києві</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() =>
                  onOpenAudit(
                    `Запит на аудит планування (об’єкт: ${selectedObject.label}, ${area} м²)`,
                  )
                }
                className="group flex min-h-12 w-full cursor-pointer items-center justify-between bg-[#ECEAE4] px-5 text-xs font-semibold tracking-[0.14em] text-[#111E18] uppercase transition-colors hover:bg-[#C9B38C]"
              >
                <span>Записатись на аудит планування</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="mt-3 text-center text-[11px] text-[#9EB0A5]">
                Або надішліть план у Direct {` `}
                <span className="text-[#ECEAE4]">@soul_space_design</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
