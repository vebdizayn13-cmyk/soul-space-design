import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  MapPin,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  EngineeringInsight,
  PortfolioCase,
  SERVICE_CATEGORIES,
  STUDIO_INFO,
} from '../data/studioData';

interface AuditModalProps {
  isOpen: boolean;
  presetNote: string;
  onClose: () => void;
}

export const AuditModal: React.FC<AuditModalProps> = ({
  isOpen,
  presetNote,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [messenger, setMessenger] = useState<'Telegram' | 'Viber' | 'Дзвінок'>('Telegram');
  const [area, setArea] = useState('');
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setComment(presetNote || '');
      setSent(false);
      setError('');
    }
  }, [isOpen, presetNote]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Будь ласка, вкажіть ваше ім’я.');
      return;
    }
    if (contact.trim().length < 5) {
      setError('Вкажіть номер телефону або нікнейм у Telegram.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1410]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto border border-[#C9B38C]/40 bg-[#16271F] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити вікно"
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 text-[#ECEAE4] transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-2 pr-12 text-[10px] tracking-[0.22em] text-[#C9B38C] uppercase">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>Soul-Space-Design · Технічний аудит</span>
        </div>

        <h2
          id="audit-modal-title"
          className="font-display mt-2 text-2xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase"
        >
          Безкоштовний аудит планування
        </h2>

        {sent ? (
          <div className="mt-6 border border-[#C9B38C]/45 bg-[#20382C] p-6">
            <div className="flex items-center gap-2.5 text-[#C9B38C]">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-display text-sm tracking-[0.1em] uppercase">
                Заявку прийнято
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#ECEAE4]/90">
              Дякуємо, <strong>{name}</strong>! Дизайнер студії зв’яжеться з вами через{' '}
              <strong>{messenger}</strong> ({contact}), щоб прийняти план об’єкта та провести
              технічний розбір.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer bg-[#C9B38C] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#111E18] uppercase"
              >
                Повернутись на сайт
              </button>
              <a
                href={STUDIO_INFO.phoneHref}
                className="border border-white/20 px-4 py-2.5 text-xs text-[#ECEAE4]"
              >
                Подзвонити: {STUDIO_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <p className="text-xs leading-relaxed text-[#9EB0A5]">
              Перевіримо план БТІ або забудовника на приховані помилки ергономіки, світла,
              вентиляції та водопостачання.
            </p>

            <div>
              <label htmlFor="audit-name" className="block text-[11px] tracking-[0.14em] text-[#ECEAE4]/80 uppercase">
                Ваше ім’я *
              </label>
              <input
                id="audit-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Наприклад, Олександр"
                className="mt-1.5 min-h-11 w-full border border-white/20 bg-[#111E18] px-3.5 text-sm text-[#ECEAE4] placeholder-[#9EB0A5]/50 focus:border-[#C9B38C] focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-[11px] tracking-[0.14em] text-[#ECEAE4]/80 uppercase">
                Зручний канал зв’язку
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {(['Telegram', 'Viber', 'Дзвінок'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMessenger(m)}
                    className={`min-h-10 cursor-pointer border text-xs transition-colors ${
                      messenger === m
                        ? 'border-[#C9B38C] bg-[#C9B38C] font-semibold text-[#111E18]'
                        : 'border-white/15 bg-[#111E18] text-[#ECEAE4]/85 hover:border-white/35'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="audit-contact" className="block text-[11px] tracking-[0.14em] text-[#ECEAE4]/80 uppercase">
                  Телефон або @username *
                </label>
                <input
                  id="audit-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+38 0__ ___ __ __"
                  className="mt-1.5 min-h-11 w-full border border-white/20 bg-[#111E18] px-3.5 text-sm text-[#ECEAE4] placeholder-[#9EB0A5]/50 focus:border-[#C9B38C] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="audit-area" className="block text-[11px] tracking-[0.14em] text-[#ECEAE4]/80 uppercase">
                  Площа (м²) / ЖК
                </label>
                <input
                  id="audit-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Напр. 95 м², Київ"
                  className="mt-1.5 min-h-11 w-full border border-white/20 bg-[#111E18] px-3.5 text-sm text-[#ECEAE4] placeholder-[#9EB0A5]/50 focus:border-[#C9B38C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="audit-comment" className="block text-[11px] tracking-[0.14em] text-[#ECEAE4]/80 uppercase">
                Коментар щодо об’єкта
              </label>
              <textarea
                id="audit-comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Опишіть задачу: квартира, будинок чи комерція, орієнтовні терміни старту..."
                className="mt-1.5 w-full border border-white/20 bg-[#111E18] p-3 text-sm text-[#ECEAE4] placeholder-[#9EB0A5]/50 focus:border-[#C9B38C] focus:outline-none"
              />
            </div>

            {error && <p className="text-xs text-[#E8A387]">{error}</p>}

            <button
              type="submit"
              className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 bg-[#C9B38C] px-6 text-xs font-semibold tracking-[0.16em] text-[#111E18] uppercase transition-colors hover:bg-[#DAC7A4]"
            >
              <Send className="h-4 w-4" />
              <span>Надіслати запит на аудит</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface CaseModalProps {
  caseItem: PortfolioCase | null;
  onClose: () => void;
  onRequestSimilar: (caseTitle: string) => void;
}

export const CaseModal: React.FC<CaseModalProps> = ({
  caseItem,
  onClose,
  onRequestSimilar,
}) => {
  if (!caseItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1410]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-white/20 bg-[#16271F] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити кейс"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 bg-[#111E18]/80 text-[#ECEAE4] backdrop-blur-sm transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="h-52 w-full overflow-hidden bg-[#111E18] sm:h-64">
          <img
            src={caseItem.image}
            alt={caseItem.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-[11px] tracking-[0.18em] text-[#C9B38C] uppercase">
            <span>{caseItem.categoryLabel}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {caseItem.location}
            </span>
            <span>·</span>
            <span>{caseItem.area}</span>
          </div>

          <h2
            id="case-modal-title"
            className="font-display mt-3 text-2xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase sm:text-3xl"
          >
            {caseItem.title}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#ECEAE4]/85">
            {caseItem.fullStory}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xs tracking-[0.16em] text-[#C9B38C] uppercase">
                Інженерні та технічні рішення
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#ECEAE4]/85">
                {caseItem.engineeringHighlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C9B38C]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs tracking-[0.16em] text-[#C9B38C] uppercase">
                Виконаний обсяг робіт
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {caseItem.deliverables.map((d) => (
                  <span
                    key={d}
                    className="border border-white/15 bg-[#111E18] px-3 py-1.5 text-xs text-[#ECEAE4]/85"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <span className="text-xs text-[#9EB0A5]">Термін: {caseItem.duration}</span>
            <button
              type="button"
              onClick={() => onRequestSimilar(caseItem.title)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 bg-[#C9B38C] px-6 text-xs font-semibold tracking-[0.14em] text-[#111E18] uppercase transition-colors hover:bg-[#DAC7A4]"
            >
              <span>Хочу подібний проєкт</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface InsightModalProps {
  insight: EngineeringInsight | null;
  onClose: () => void;
  onOpenAudit: (presetNote?: string) => void;
}

export const InsightModal: React.FC<InsightModalProps> = ({
  insight,
  onClose,
  onOpenAudit,
}) => {
  if (!insight) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1410]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-modal-title"
    >
      <div className="relative w-full max-w-xl border border-white/20 bg-[#16271F] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити нотатку"
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 text-[#ECEAE4] hover:border-[#C9B38C]"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="text-[10px] tracking-[0.22em] text-[#C9B38C] uppercase">
          {insight.tag} · {STUDIO_INFO.instagramHandle}
        </span>

        <h2
          id="insight-modal-title"
          className="font-display mt-2 text-xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase sm:text-2xl"
        >
          {insight.title}
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-[#9EB0A5]">{insight.excerpt}</p>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
          {insight.checklist.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#ECEAE4]/90">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C9B38C]" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={() => {
              const title = insight.title;
              onClose();
              onOpenAudit(`Питання щодо інженерії: ${title}`);
            }}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 bg-[#C9B38C] px-5 text-xs font-semibold tracking-[0.14em] text-[#111E18] uppercase hover:bg-[#DAC7A4]"
          >
            <span>Проконсультуватись з дизайнером</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ServicesCatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAudit: (presetNote?: string) => void;
}

export const ServicesCatalogModal: React.FC<ServicesCatalogModalProps> = ({
  isOpen,
  onClose,
  onOpenAudit,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1410]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="services-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#C9B38C]/35 bg-[#16271F] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити каталог послуг"
          className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 text-[#ECEAE4] transition-colors hover:border-[#C9B38C] hover:text-[#C9B38C]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-2 pr-12 text-[10px] tracking-[0.22em] text-[#C9B38C] uppercase">
          <Layers className="h-3.5 w-3.5 shrink-0" />
          <span>Soul-Space-Design · Повний спектр</span>
        </div>

        <h2
          id="services-modal-title"
          className="font-display mt-2 pr-10 text-2xl font-light tracking-[0.06em] text-[#ECEAE4] uppercase"
        >
          Усі послуги студії (36 напрямів)
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
          {SERVICE_CATEGORIES.map((cat) => (
            <div key={cat.group} className="border border-white/10 bg-[#111E18]/80 p-5">
              <h3 className="font-display text-xs font-medium tracking-[0.14em] text-[#C9B38C] uppercase">
                {cat.group}
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#ECEAE4]/85">
                {cat.items.map((item) => (
                  <li key={item} className="leading-relaxed">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <span className="text-xs text-[#9EB0A5]">
            Київ та онлайн по всьому світу · Проєкт і ремонт під ключ
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAudit('Підбір формату співпраці з каталогу послуг');
            }}
            className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 bg-[#C9B38C] px-6 text-xs font-semibold tracking-[0.14em] text-[#111E18] uppercase transition-colors hover:bg-[#DAC7A4] sm:w-auto"
          >
            <span>Уточнити формат під мій об’єкт</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
