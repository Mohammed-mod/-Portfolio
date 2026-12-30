import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { ProjectModal } from './components/ProjectModal';
import { SelectedWork } from './components/SelectedWork';
import { SelectedWorkModal } from './components/SelectedWorkModal';
import { Skills } from './components/Skills';
import {
  ContactDetails,
  DEFAULT_CONTACT_DETAILS,
  Language,
  PortfolioProject,
  UI_COPY,
} from './data/portfolioData';
import { SelectedWorkItem } from './data/selectedWorkData';

const LANG_KEY = 'me_portfolio_lang';
const CONTACT_KEY = 'me_portfolio_contact_v1';
const PORTRAIT_KEY = 'me_portfolio_portrait_v1';

function loadInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function loadInitialContact(): ContactDetails {
  try {
    const raw = window.localStorage.getItem(CONTACT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ContactDetails>;
      return { ...DEFAULT_CONTACT_DETAILS, ...parsed };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CONTACT_DETAILS;
}

function loadInitialPortrait(): string | null {
  try {
    return window.localStorage.getItem(PORTRAIT_KEY);
  } catch {
    return null;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLang);
  const [contact, setContact] = useState<ContactDetails>(loadInitialContact);
  const [portraitUrl, setPortraitUrl] = useState<string | null>(loadInitialPortrait);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );
  const [selectedWorkItem, setSelectedWorkItem] =
    useState<SelectedWorkItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = UI_COPY.seo.title[lang];

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', UI_COPY.seo.description[lang]);
    }
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const handleSaveContact = (next: ContactDetails) => {
    setContact(next);
    try {
      window.localStorage.setItem(CONTACT_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handlePortraitChange = (dataUrl: string | null) => {
    setPortraitUrl(dataUrl);
    try {
      if (dataUrl) {
        window.localStorage.setItem(PORTRAIT_KEY, dataUrl);
      } else {
        window.localStorage.removeItem(PORTRAIT_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div className="min-h-screen bg-[#F6F2EB] text-[#0E1F36] flex flex-col">
      <a
        href="#portfolio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#0E1F36] focus:text-[#FCFBF8] focus:text-sm focus:font-semibold"
      >
        {lang === 'en' ? 'Skip to portfolio' : 'انتقل إلى الأعمال'}
      </a>

      <Navbar lang={lang} onToggleLang={toggleLanguage} />

      <main className="flex-1">
        <Hero lang={lang} />
        <About
          lang={lang}
          contact={contact}
          portraitUrl={portraitUrl}
          onPortraitChange={handlePortraitChange}
        />
        <Skills lang={lang} />
        <SelectedWork lang={lang} onSelectItem={setSelectedWorkItem} />
        <Portfolio lang={lang} onSelectProject={setSelectedProject} />
        <Contact
          lang={lang}
          contact={contact}
          onSaveContact={handleSaveContact}
        />
      </main>

      <Footer lang={lang} onToggleLang={toggleLanguage} />

      <SelectedWorkModal
        item={selectedWorkItem}
        lang={lang}
        onClose={() => setSelectedWorkItem(null)}
      />

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
