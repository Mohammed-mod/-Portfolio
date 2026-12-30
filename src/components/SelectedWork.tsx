import { useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Film } from 'lucide-react';
import { Language } from '../data/portfolioData';
import {
  SELECTED_WORK_COPY,
  SELECTED_WORK_ITEMS,
  SelectedWorkCategory,
  SelectedWorkItem,
} from '../data/selectedWorkData';
import { useReveal } from '../hooks/useReveal';

interface SelectedWorkProps {
  lang: Language;
  onSelectItem: (item: SelectedWorkItem) => void;
}

function SelectedWorkThumb({
  item,
  lang,
}: {
  item: SelectedWorkItem;
  lang: Language;
}) {
  const [failed, setFailed] = useState(false);
  const first = item.media[0];

  if (!first || failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0E1F36] text-[#F6F2EB]">
        <span className="text-xs text-[#64C6C9] mb-2">
          {item.projectStatusLabel[lang]}
        </span>
        <span className="font-editorial text-lg font-semibold leading-snug">
          {item.title[lang]}
        </span>
      </div>
    );
  }

  if (first.type === 'video') {
    return (
      <div className="relative w-full h-full bg-[#0E1F36] flex items-center justify-center">
        <video
          src={first.src}
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <img
      src={first.src}
      alt={first.alt[lang]}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
    />
  );
}

export function SelectedWork({ lang, onSelectItem }: SelectedWorkProps) {
  const [activeCategory, setActiveCategory] =
    useState<SelectedWorkCategory>('all');
  const { ref, visible } = useReveal<HTMLElement>();
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const filtered =
    activeCategory === 'all'
      ? SELECTED_WORK_ITEMS
      : SELECTED_WORK_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="selected-work"
      ref={ref}
      className={`border-b border-[#D9CFC0] bg-[#F6F2EB] scroll-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold text-[#0D7377]">
              {SELECTED_WORK_COPY.index[lang]}
            </p>
            <h2 className="font-editorial balance-text text-[#0E1F36] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-semibold tracking-tight">
              {SELECTED_WORK_COPY.title[lang]}
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#445368]">
              {SELECTED_WORK_COPY.lead[lang]}
            </p>
          </div>

          <p className="text-sm text-[#445368] tabular-nums whitespace-nowrap shrink-0">
            {SELECTED_WORK_COPY.countLabel[lang](filtered.length)}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={SELECTED_WORK_COPY.ariaLabelFilters[lang]}
          className="flex items-center gap-1 p-1 bg-[#ECE5D8] rounded-lg overflow-x-auto max-w-full w-fit mb-10"
        >
          {SELECTED_WORK_COPY.filters.map((filter) => {
            const isActive = activeCategory === filter.id;
            const count =
              filter.id === 'all'
                ? SELECTED_WORK_ITEMS.length
                : SELECTED_WORK_ITEMS.filter((i) => i.category === filter.id)
                    .length;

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
                <span>{filter.label[lang]}</span>
                <span className="ms-1.5 text-xs opacity-70 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-dashed border-[#D9CFC0] bg-[#FCFBF8] rounded-lg p-10 sm:p-14 text-center space-y-3">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#ECE5D8] text-[#0E1F36] flex items-center justify-center">
              <Film className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-editorial text-xl font-semibold text-[#0E1F36]">
              {SELECTED_WORK_COPY.emptyVideo.title[lang]}
            </h3>
            <p className="text-sm sm:text-[15px] leading-[1.7] text-[#445368] max-w-xl mx-auto">
              {SELECTED_WORK_COPY.emptyVideo.body[lang]}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col border border-[#D9CFC0] rounded-lg overflow-hidden bg-[#FCFBF8] hover:border-[#0D7377] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectItem(item)}
                  aria-label={`${SELECTED_WORK_COPY.viewLarger[lang]}: ${item.title[lang]}`}
                  className="block w-full aspect-square bg-[#ECE5D8] border-b border-[#ECE5D8] overflow-hidden p-2 sm:p-3 cursor-pointer focus-visible:outline-offset-[-3px]"
                >
                  <SelectedWorkThumb item={item} lang={lang} />
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#445368]">
                      <span className="font-semibold text-[#0D7377]">
                        {item.projectStatusLabel[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.categoryLabel[lang]}</span>
                      {item.media.length > 1 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {SELECTED_WORK_COPY.getMediaCountLabel(
                              item.media.length,
                              lang
                            )}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-editorial text-lg sm:text-[19px] font-semibold text-[#0E1F36] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectItem(item)}
                        className="text-start hover:text-[#0D7377] transition-colors cursor-pointer"
                      >
                        {item.title[lang]}
                      </button>
                    </h3>

                    <p className="text-sm leading-[1.68] text-[#445368]">
                      {item.shortDescription[lang]}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <dl className="pt-4 border-t border-[#ECE5D8] space-y-2 text-xs">
                      <div className="space-y-0.5">
                        <dt className="font-semibold text-[#0E1F36]">
                          {SELECTED_WORK_COPY.roleLabel[lang]}
                        </dt>
                        <dd className="text-[#445368] leading-relaxed">
                          {item.role[lang]}
                        </dd>
                      </div>
                      <div className="space-y-0.5">
                        <dt className="font-semibold text-[#0E1F36]">
                          {SELECTED_WORK_COPY.toolsLabel[lang]}
                        </dt>
                        <dd className="text-[#445368] leading-relaxed">
                          {item.toolsUsed[lang]}
                        </dd>
                      </div>
                    </dl>

                    <div className="pt-3 border-t border-[#ECE5D8] flex items-center justify-between gap-3">
                      <span className="text-xs text-[#445368] truncate">
                        {item.platformNote[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectItem(item)}
                        className="inline-flex items-center gap-1 min-h-[36px] text-xs font-semibold text-[#0E1F36] group-hover:text-[#0D7377] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          {lang === 'en' ? 'Open' : 'فتح'}
                        </span>
                        <ArrowIcon
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
