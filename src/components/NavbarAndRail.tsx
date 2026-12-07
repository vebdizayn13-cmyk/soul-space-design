import React, { useState } from 'react';
import { Menu, X, Phone, Star, Instagram, Facebook, MapPin } from 'lucide-react';
import { StudioLogo } from './StudioLogo';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarAndRailProps {
  onOpenAudit: (presetNote?: string) => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'Філософія' },
  { href: '#directions', label: 'Послуги й кейси' },
  { href: '#process', label: 'Етапи' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#reviews', label: 'Відгуки' },
];

export const NavbarAndRail: React.FC<NavbarAndRailProps> = ({ onOpenAudit }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#16271F]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 sm:px-8 lg:pl-20 lg:pr-12">
          <StudioLogo />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Головна навігація">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] tracking-[0.14em] text-[#ECEAE4]/80 uppercase transition-colors hover:text-[#C9B38C]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="#reviews"
              className="inline-flex items-center gap-1.5 border border-white/15 bg-[#1E3329]/80 px-2.5 py-1.5 text-[11px] tracking-[0.08em] text-[#ECEAE4] transition-colors hover:border-[#C9B38C]/60"
              title="Оцінка студії у Google Maps"
            >
              <Star className="h-3.5 w-3.5 fill-[#C9B38C] text-[#C9B38C]" />
              <span className="font-medium">{STUDIO_INFO.rating}</span>
              <span className="text-[#9EB0A5]">({STUDIO_INFO.reviewsCount})</span>
            </a>

            <a
              href={STUDIO_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-[12px] tracking-[0.08em] text-[#ECEAE4]/90 transition-colors hover:text-[#C9B38C]"
            >
              <Phone className="h-3.5 w-3.5 text-[#C9B38C]" />
              <span>{STUDIO_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenAudit()}
              className="cursor-pointer border border-[#C9B38C] bg-[#C9B38C]/10 px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#ECEAE4] uppercase transition-all hover:bg-[#C9B38C] hover:text-[#111E18]"
            >
              Аудит планування
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[#ECEAE4] lg:hidden"
            aria-label={mobileOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#111E18] px-5 py-6 lg:hidden">
            <nav className="flex flex-col gap-4" aria-label="Мобільна навігація">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1 text-sm tracking-[0.14em] text-[#ECEAE4] uppercase"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/20 px-4 text-sm text-[#ECEAE4]"
              >
                <Phone className="h-4 w-4 text-[#C9B38C]" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAudit();
                }}
                className="min-h-11 cursor-pointer bg-[#C9B38C] px-4 text-xs font-semibold tracking-[0.16em] text-[#111E18] uppercase"
              >
                Безкоштовний аудит планування
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Left vertical architectural rail matching the editorial reference */}
      <aside
        className="pointer-events-none fixed top-0 left-0 z-30 hidden h-screen w-14 flex-col items-center justify-between border-r border-white/10 py-24 lg:flex"
        aria-label="Швидкі соціальні посилання"
      >
        <div className="pointer-events-auto flex flex-col items-center gap-5 pt-4">
          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram Soul-Space-Design"
            className="text-[#ECEAE4]/65 transition-colors hover:text-[#C9B38C]"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={STUDIO_INFO.facebookUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook Soul-Space-Design"
            className="text-[#ECEAE4]/65 transition-colors hover:text-[#C9B38C]"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href={STUDIO_INFO.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Google Maps Soul-Space-Design"
            className="text-[#ECEAE4]/65 transition-colors hover:text-[#C9B38C]"
          >
            <MapPin className="h-4 w-4" />
          </a>
        </div>

        <div className="flex flex-col items-center gap-4">
          <span className="h-12 w-px bg-white/20" />
          <span className="writing-vertical rotate-180 text-[10px] tracking-[0.28em] text-[#9EB0A5]/80 uppercase">
            SOUL · SPACE · KYIV
          </span>
        </div>
      </aside>
    </>
  );
};
