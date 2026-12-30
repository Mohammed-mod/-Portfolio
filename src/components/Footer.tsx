import { ArrowUp } from 'lucide-react';
import { Language, UI_COPY } from '../data/portfolioData';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Footer({ lang, onToggleLang }: FooterProps) {
  return (
    <footer className="bg-[#091525] text-[#B8C3D2] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#FCFBF8]">
            {UI_COPY.fullName[lang]}
          </p>
          <p className="text-xs text-[#B8C3D2]">
            {UI_COPY.footer.note[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <button
            type="button"
            onClick={onToggleLang}
            className="text-[#FCFBF8] hover:text-[#64C6C9] transition-colors cursor-pointer whitespace-nowrap"
          >
            {UI_COPY.langToggle[lang]}
          </button>
          <a
            href="#home"
            className="inline-flex items-center gap-1 text-[#FCFBF8] hover:text-[#64C6C9] transition-colors whitespace-nowrap"
          >
            <span>{UI_COPY.footer.backToTop[lang]}</span>
            <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
