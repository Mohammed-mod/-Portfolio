import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language, UI_COPY } from '../data/portfolioData';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: UI_COPY.nav.home[lang] },
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#skills', label: UI_COPY.nav.skills[lang] },
    { href: '#portfolio', label: UI_COPY.nav.portfolio[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#F6F2EB]/95 backdrop-blur-sm border-b border-[#D9CFC0]">
      <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="font-editorial text-lg font-semibold tracking-tight text-[#0E1F36] whitespace-nowrap shrink-0 hover:text-[#0D7377] transition-colors"
        >
          {UI_COPY.brand[lang]}
        </a>

        <nav
          aria-label={lang === 'en' ? 'Primary navigation' : 'التنقل الرئيسي'}
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#445368] hover:text-[#0E1F36] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#0D7377] decoration-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'تبديل اللغة إلى الإنجليزية'}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-semibold text-[#FCFBF8] bg-[#0E1F36] hover:bg-[#0D7377] transition-colors whitespace-nowrap shrink-0 rounded-md cursor-pointer"
          >
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{UI_COPY.langToggle[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? lang === 'en'
                  ? 'Close navigation menu'
                  : 'إغلاق القائمة'
                : lang === 'en'
                  ? 'Open navigation menu'
                  : 'فتح القائمة'
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0E1F36] hover:bg-[#ECE5D8] rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label={lang === 'en' ? 'Mobile navigation' : 'قائمة الجوال'}
          className="md:hidden bg-[#FCFBF8] border-b border-[#D9CFC0] px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#ECE5D8]">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center min-h-[44px] text-base font-medium text-[#0E1F36] hover:text-[#0D7377] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
