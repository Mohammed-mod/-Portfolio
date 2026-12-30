import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  X,
} from 'lucide-react';
import { Language } from '../data/portfolioData';
import {
  SELECTED_WORK_COPY,
  SelectedWorkItem,
} from '../data/selectedWorkData';

interface SelectedWorkModalProps {
  item: SelectedWorkItem | null;
  lang: Language;
  onClose: () => void;
}

export function SelectedWorkModal({
  item,
  lang,
  onClose,
}: SelectedWorkModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setSlideIndex(0);
    setCopied(false);
    setImgFailed(false);
  }, [item?.id]);

  useEffect(() => {
    setImgFailed(false);
  }, [slideIndex]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (item.media.length > 1) {
        if (e.key === 'ArrowRight') {
          setSlideIndex((prev) =>
            lang === 'ar'
              ? (prev - 1 + item.media.length) % item.media.length
              : (prev + 1) % item.media.length
          );
        }
        if (e.key === 'ArrowLeft') {
          setSlideIndex((prev) =>
            lang === 'ar'
              ? (prev + 1) % item.media.length
              : (prev - 1 + item.media.length) % item.media.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, lang, onClose]);

  if (!item) return null;

  const currentMedia = item.media[slideIndex];
  const hasMultiple = item.media.length > 1;
  const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft;
  const NextIcon = lang === 'ar' ? ChevronLeft : ChevronRight;

  const handleCopyCaption = async () => {
    if (!item.arabicCaption) return;
    try {
      await navigator.clipboard.writeText(item.arabicCaption);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="selected-work-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0E1F36]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-lg bg-[#FCFBF8] border border-[#D9CFC0] text-[#0E1F36]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#FCFBF8]/95 backdrop-blur-xs border-b border-[#D9CFC0]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#445368]">
            <span className="font-semibold text-[#0D7377]">
              {item.projectStatusLabel[lang]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.categoryLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{item.platformNote[lang]}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={SELECTED_WORK_COPY.close[lang]}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-sm font-medium text-[#0E1F36] hover:bg-[#ECE5D8] rounded-md transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>{SELECTED_WORK_COPY.close[lang]}</span>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8 lg:p-10 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="relative w-full rounded-lg border border-[#D9CFC0] bg-[#ECE5D8] overflow-hidden flex items-center justify-center min-h-[280px] p-3">
                {currentMedia && !imgFailed ? (
                  currentMedia.type === 'video' ? (
                    <video
                      src={currentMedia.src}
                      controls
                      playsInline
                      className="w-full max-h-[68vh] rounded-md bg-black"
                    />
                  ) : (
                    <img
                      src={currentMedia.src}
                      alt={currentMedia.alt[lang]}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-auto max-w-full max-h-[68vh] h-auto object-contain rounded-sm"
                    />
                  )
                ) : (
                  <div className="p-10 text-center text-sm text-[#445368]">
                    {item.title[lang]}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#445368]">
                  {currentMedia?.caption[lang]}
                </p>

                {hasMultiple && (
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-medium text-[#445368] tabular-nums">
                      {SELECTED_WORK_COPY.slideLabel[lang](
                        slideIndex + 1,
                        item.media.length
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) =>
                            (prev - 1 + item.media.length) % item.media.length
                        )
                      }
                      aria-label={SELECTED_WORK_COPY.previousSlide[lang]}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D9CFC0] bg-[#FCFBF8] text-[#0E1F36] hover:border-[#0D7377] hover:text-[#0D7377] transition-colors cursor-pointer"
                    >
                      <PrevIcon className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((prev) => (prev + 1) % item.media.length)
                      }
                      aria-label={SELECTED_WORK_COPY.nextSlide[lang]}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#D9CFC0] bg-[#FCFBF8] text-[#0E1F36] hover:border-[#0D7377] hover:text-[#0D7377] transition-colors cursor-pointer"
                    >
                      <NextIcon className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {hasMultiple && (
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  {item.media.map((mediaItem, idx) => (
                    <button
                      key={mediaItem.src}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={mediaItem.caption[lang]}
                      className={`w-20 h-20 rounded-md overflow-hidden border-2 p-1 bg-[#ECE5D8] shrink-0 transition-colors cursor-pointer ${
                        idx === slideIndex
                          ? 'border-[#0D7377]'
                          : 'border-[#D9CFC0] hover:border-[#0E1F36]/40'
                      }`}
                    >
                      <img
                        src={mediaItem.src}
                        alt={mediaItem.alt[lang]}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h2
                  id="selected-work-modal-title"
                  className="font-editorial text-2xl sm:text-[28px] font-semibold text-[#0E1F36] leading-tight"
                >
                  {item.title[lang]}
                </h2>
                <p className="text-[15px] leading-[1.72] text-[#445368]">
                  {item.fullDescription[lang]}
                </p>
              </div>

              <dl className="divide-y divide-[#ECE5D8] border-y border-[#D9CFC0]">
                <div className="py-3.5 space-y-1">
                  <dt className="text-xs font-semibold text-[#0E1F36]">
                    {SELECTED_WORK_COPY.roleLabel[lang]}
                  </dt>
                  <dd className="text-sm text-[#445368] leading-relaxed">
                    {item.role[lang]}
                  </dd>
                </div>
                <div className="py-3.5 space-y-1">
                  <dt className="text-xs font-semibold text-[#0E1F36]">
                    {SELECTED_WORK_COPY.toolsLabel[lang]}
                  </dt>
                  <dd className="text-sm text-[#445368] leading-relaxed">
                    {item.toolsUsed[lang]}
                  </dd>
                </div>
                <div className="py-3.5 space-y-1">
                  <dt className="text-xs font-semibold text-[#0E1F36]">
                    {SELECTED_WORK_COPY.platformLabel[lang]}
                  </dt>
                  <dd className="text-sm text-[#445368] leading-relaxed">
                    {item.platformNote[lang]}
                  </dd>
                </div>
              </dl>

              {item.assetNote && (
                <p className="text-xs leading-relaxed text-[#445368]">
                  {item.assetNote[lang]}
                </p>
              )}

              <div className="p-4 rounded-md border border-[#D9CFC0] bg-[#F6F2EB] text-xs leading-relaxed text-[#445368]">
                {SELECTED_WORK_COPY.transparencyNote[lang]}
              </div>
            </div>
          </div>

          {item.arabicCaption && (
            <div className="pt-6 border-t border-[#D9CFC0] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#0E1F36]">
                  {SELECTED_WORK_COPY.captionHeading[lang]}
                </h3>
                <button
                  type="button"
                  onClick={handleCopyCaption}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-[#FCFBF8] bg-[#0D7377] hover:bg-[#0A5B5E] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {copied
                      ? SELECTED_WORK_COPY.copied[lang]
                      : SELECTED_WORK_COPY.copyCaption[lang]}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div
                  dir="rtl"
                  className="lg:col-span-7 p-5 sm:p-6 rounded-md border border-[#D9CFC0] bg-[#F6F2EB] font-arabic-text text-[15px] leading-[1.9] text-[#0E1F36] whitespace-pre-line text-right"
                >
                  {item.arabicCaption}
                </div>

                {item.englishCaptionSummary && (
                  <div
                    dir="ltr"
                    className="lg:col-span-5 p-5 sm:p-6 rounded-md border border-[#D9CFC0] bg-[#FCFBF8] text-left space-y-2"
                  >
                    <p className="text-xs font-semibold text-[#0D7377]">
                      {SELECTED_WORK_COPY.englishNoteHeading[lang]}
                    </p>
                    <p className="text-sm leading-[1.7] text-[#445368]">
                      {item.englishCaptionSummary}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
