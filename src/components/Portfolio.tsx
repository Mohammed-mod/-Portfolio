import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import {
  Language,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
  UI_COPY,
} from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface PortfolioProps {
  lang: Language;
  onSelectProject: (project: PortfolioProject) => void;
}

function ProjectCardVisual({
  project,
  lang,
}: {
  project: PortfolioProject;
  lang: Language;
}) {
  const [imgError, setImgError] = useState(false);

  if (project.visualVariant === 'typography-matrix') {
    return (
      <div className="w-full h-full bg-[#0E1F36] text-[#F6F2EB] p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[#B8C3D2] border-b border-white/15 pb-3">
          <span>English · EN</span>
          <span className="font-arabic-text">العربية · AR</span>
        </div>
        <div className="space-y-4 my-4">
          <p className="font-ltr-display text-lg sm:text-xl leading-snug text-[#FCFBF8]" dir="ltr">
            “Simplify the opening line so the value reads in two seconds.”
          </p>
          <div className="h-px bg-[#64C6C9]/50 w-16" aria-hidden="true" />
          <p className="font-arabic-text text-lg sm:text-xl leading-relaxed text-[#64C6C9]" dir="rtl">
            «بسّط السطر الأول لتتضح الفكرة في ثانيتين.»
          </p>
        </div>
        <p className="text-xs text-[#B8C3D2]">
          {project.imageCaption[lang]}
        </p>
      </div>
    );
  }

  if (project.visualVariant === 'workflow-diagram') {
    const steps =
      lang === 'en'
        ? [
            { num: '01', label: 'Brief & AI Research' },
            { num: '02', label: 'Bilingual Drafting' },
            { num: '03', label: 'Photoshop Design' },
            { num: '04', label: 'Human Review' },
          ]
        : [
            { num: '٠١', label: 'ملخص وبحث ذكي' },
            { num: '٠٢', label: 'صياغة ثنائية اللغة' },
            { num: '٠٣', label: 'تصميم بفوتوشوب' },
            { num: '٠٤', label: 'مراجعة بشرية' },
          ];

    return (
      <div className="w-full h-full bg-[#ECE5D8] p-6 sm:p-8 flex flex-col justify-between">
        <div className="text-xs font-medium text-[#445368]">
          {project.format[lang]}
        </div>
        <div className="grid grid-cols-2 gap-3 my-4">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`p-4 rounded-md border ${
                i === 3
                  ? 'bg-[#0E1F36] border-[#0E1F36] text-[#FCFBF8]'
                  : 'bg-[#FCFBF8] border-[#D9CFC0] text-[#0E1F36]'
              }`}
            >
              <span
                className={`text-xs font-semibold tabular-nums block mb-1 ${
                  i === 3 ? 'text-[#64C6C9]' : 'text-[#0D7377]'
                }`}
              >
                {step.num}
              </span>
              <span className="text-sm font-semibold leading-snug block">
                {step.label}
              </span>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#445368]">
          {project.imageCaption[lang]}
        </p>
      </div>
    );
  }

  if (project.image && !imgError) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt[lang]}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="w-full h-full bg-[#0E1F36] text-[#F6F2EB] p-8 flex flex-col items-center justify-center text-center">
      <span className="text-xs text-[#64C6C9] mb-2">{project.sampleLabel[lang]}</span>
      <span className="font-editorial text-xl font-semibold">{project.title[lang]}</span>
    </div>
  );
}

export function Portfolio({ lang, onSelectProject }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const { ref, visible } = useReveal<HTMLElement>();
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const filtered =
    activeCategory === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      ref={ref}
      className={`border-b border-[#D9CFC0] bg-[#FCFBF8] scroll-reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold text-[#0D7377]">
              {UI_COPY.portfolio.index[lang]}
            </p>
            <h2 className="font-editorial balance-text text-[#0E1F36] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-semibold tracking-tight">
              {UI_COPY.portfolio.title[lang]}
            </h2>
          </div>

          <p className="text-sm text-[#445368] tabular-nums whitespace-nowrap shrink-0">
            {UI_COPY.portfolio.countLabel[lang](filtered.length)}
          </p>
        </div>

        <div className="border border-[#D9CFC0] bg-[#F6F2EB] rounded-lg px-5 py-4 mb-10">
          <p className="text-sm leading-[1.65] text-[#445368]">
            {UI_COPY.portfolio.disclaimer[lang]}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={lang === 'en' ? 'Filter portfolio by category' : 'تصفية الأعمال حسب الفئة'}
          className="flex items-center gap-1 p-1 bg-[#ECE5D8] rounded-lg overflow-x-auto max-w-full w-fit mb-10"
        >
          {UI_COPY.portfolio.filters.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(filter.id)}
                className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#FCFBF8] text-[#0E1F36] shadow-xs'
                    : 'text-[#445368] hover:text-[#0E1F36]'
                }`}
              >
                {filter.label[lang]}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project, idx) => {
            const spanWide = activeCategory === 'all' && idx === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col border border-[#D9CFC0] rounded-lg overflow-hidden bg-[#FCFBF8] hover:border-[#0D7377] transition-colors ${
                  spanWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`${UI_COPY.portfolio.openProject[lang]}: ${project.title[lang]}`}
                  className={`block text-start w-full overflow-hidden bg-[#ECE5D8] cursor-pointer focus-visible:outline-offset-[-3px] ${
                    spanWide
                      ? 'md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[340px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <ProjectCardVisual project={project} lang={lang} />
                </button>

                <div
                  className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${
                    spanWide ? 'md:col-span-5' : 'flex-1'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#445368]">
                      <span className="font-semibold text-[#0D7377]">
                        {project.sampleLabel[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.format[lang]}</span>
                    </div>

                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0E1F36] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-start hover:text-[#0D7377] transition-colors cursor-pointer"
                      >
                        {project.title[lang]}
                      </button>
                    </h3>

                    <p className="text-[15px] leading-[1.68] text-[#445368]">
                      {project.summary[lang]}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#ECE5D8] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#445368] truncate">
                      {project.platform[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#0E1F36] group-hover:text-[#0D7377] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{UI_COPY.portfolio.openProject[lang]}</span>
                      <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
