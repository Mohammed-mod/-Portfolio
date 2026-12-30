import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { Language, PortfolioProject, UI_COPY } from '../data/portfolioData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const [captionMode, setCaptionMode] = useState<'both' | 'en' | 'ar'>('both');
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setCopied(false);
    setImgError(false);
    setCaptionMode('both');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleCopyCaption = async () => {
    const text =
      captionMode === 'en'
        ? `${project.sampleCaption.en}\n\n${project.hashtags.en}`
        : captionMode === 'ar'
          ? `${project.sampleCaption.ar}\n\n${project.hashtags.ar}`
          : `${project.sampleCaption.en}\n\n${project.hashtags.en}\n\n---\n\n${project.sampleCaption.ar}\n\n${project.hashtags.ar}`;
    try {
      await navigator.clipboard.writeText(text);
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
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0E1F36]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg bg-[#FCFBF8] border border-[#D9CFC0] text-[#0E1F36]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FCFBF8]/95 backdrop-blur-xs border-b border-[#D9CFC0]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#445368]">
            <span className="font-semibold text-[#0D7377]">
              {project.sampleLabel[lang]}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.categoryLabel[lang]}</span>
            <span aria-hidden="true">·</span>
            <span>{project.format[lang]}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.modal.close[lang]}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-sm font-medium text-[#0E1F36] hover:bg-[#ECE5D8] rounded-md transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>{UI_COPY.modal.close[lang]}</span>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-10 space-y-10">
          <div className="space-y-3">
            <h2
              id="modal-project-title"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0E1F36] leading-tight"
            >
              {project.title[lang]}
            </h2>
            <p className="text-base leading-[1.7] text-[#445368] max-w-[65ch]">
              {project.summary[lang]}
            </p>
          </div>

          {project.visualVariant === 'photo' && project.image && !imgError && (
            <figure className="space-y-2.5">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#D9CFC0] bg-[#ECE5D8]">
                <img
                  src={project.image}
                  alt={project.imageAlt[lang]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-[#445368]">
                {project.imageCaption[lang]}
              </figcaption>
            </figure>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-[#D9CFC0]">
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-sm font-semibold text-[#0E1F36]">
                {UI_COPY.modal.briefHeading[lang]}
              </h3>
              <p className="text-[15px] leading-[1.72] text-[#445368]">
                {project.brief[lang]}
              </p>
            </div>
            <div className="md:col-span-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#0E1F36]">
                {UI_COPY.modal.deliverablesHeading[lang]}
              </h3>
              <ul className="space-y-2 text-sm text-[#445368]">
                {project.deliverables[lang].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-xs font-semibold text-[#0D7377] tabular-nums mt-0.5 shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {project.videoBeats && (
            <div className="space-y-4 pt-6 border-t border-[#D9CFC0]">
              <h3 className="text-sm font-semibold text-[#0E1F36]">
                {UI_COPY.modal.videoSheetHeading[lang]}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#0E1F36]/20 text-[#445368] text-xs font-semibold">
                      <th className="py-3 pe-4 text-start w-24">
                        {UI_COPY.modal.timeCol[lang]}
                      </th>
                      <th className="py-3 pe-4 text-start">
                        {UI_COPY.modal.visualCol[lang]}
                      </th>
                      <th className="py-3 text-start">
                        {UI_COPY.modal.audioCol[lang]}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE5D8]">
                    {project.videoBeats.map((beat) => (
                      <tr key={beat.time}>
                        <td className="py-3.5 pe-4 font-semibold text-[#0D7377] tabular-nums align-top whitespace-nowrap">
                          {beat.time}
                        </td>
                        <td className="py-3.5 pe-4 text-[#0E1F36] align-top">
                          {beat.visual[lang]}
                        </td>
                        <td className="py-3.5 text-[#445368] align-top">
                          {beat.audio[lang]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {project.copyPairs && (
            <div className="space-y-4 pt-6 border-t border-[#D9CFC0]">
              <h3 className="text-sm font-semibold text-[#0E1F36]">
                {UI_COPY.modal.copyMatrixHeading[lang]}
              </h3>
              <div className="divide-y divide-[#D9CFC0] border-y border-[#D9CFC0]">
                {project.copyPairs.map((pair, idx) => (
                  <div
                    key={idx}
                    className="py-5 grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    <div dir="ltr" className="space-y-1.5 text-left">
                      <p className="text-xs font-semibold text-[#0D7377]">
                        EN · {pair.context.en}
                      </p>
                      <p className="text-[15px] leading-[1.65] text-[#0E1F36]">
                        {pair.en}
                      </p>
                    </div>
                    <div dir="rtl" className="space-y-1.5 text-right font-arabic-text">
                      <p className="text-xs font-semibold text-[#0D7377]">
                        AR · {pair.context.ar}
                      </p>
                      <p className="text-[15px] leading-[1.75] text-[#0E1F36]">
                        {pair.ar}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.calendarRows && (
            <div className="space-y-4 pt-6 border-t border-[#D9CFC0]">
              <h3 className="text-sm font-semibold text-[#0E1F36]">
                {UI_COPY.modal.calendarHeading[lang]}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#0E1F36]/20 text-[#445368] text-xs font-semibold">
                      <th className="py-3 pe-4 text-start">{UI_COPY.modal.dayCol[lang]}</th>
                      <th className="py-3 pe-4 text-start">{UI_COPY.modal.pillarCol[lang]}</th>
                      <th className="py-3 pe-4 text-start">{UI_COPY.modal.formatCol[lang]}</th>
                      <th className="py-3 text-start">{UI_COPY.modal.goalCol[lang]}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE5D8]">
                    {project.calendarRows.map((row) => (
                      <tr key={row.day.en}>
                        <td className="py-3.5 pe-4 font-semibold text-[#0E1F36] whitespace-nowrap">
                          {row.day[lang]}
                        </td>
                        <td className="py-3.5 pe-4 text-[#0D7377] font-medium whitespace-nowrap">
                          {row.pillar[lang]}
                        </td>
                        <td className="py-3.5 pe-4 text-[#445368] whitespace-nowrap">
                          {row.format[lang]}
                        </td>
                        <td className="py-3.5 text-[#445368]">{row.objective[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="space-y-4 pt-6 border-t border-[#D9CFC0]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-sm font-semibold text-[#0E1F36]">
                {UI_COPY.modal.captionHeading[lang]}
              </h3>

              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1 p-1 bg-[#ECE5D8] rounded-md">
                  {(['both', 'en', 'ar'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setCaptionMode(mode)}
                      className={`px-3 py-1 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                        captionMode === mode
                          ? 'bg-[#FCFBF8] text-[#0E1F36]'
                          : 'text-[#445368] hover:text-[#0E1F36]'
                      }`}
                    >
                      {mode === 'both'
                        ? UI_COPY.modal.viewBoth[lang]
                        : mode === 'en'
                          ? UI_COPY.modal.viewEn[lang]
                          : UI_COPY.modal.viewAr[lang]}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleCopyCaption}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-semibold text-[#FCFBF8] bg-[#0D7377] hover:bg-[#0A5B5E] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {copied
                      ? UI_COPY.modal.copied[lang]
                      : UI_COPY.modal.copyCaption[lang]}
                  </span>
                </button>
              </div>
            </div>

            <div
              className={`grid gap-5 ${
                captionMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {(captionMode === 'both' || captionMode === 'en') && (
                <div
                  dir="ltr"
                  className="p-5 rounded-md border border-[#D9CFC0] bg-[#F6F2EB] space-y-3 text-left"
                >
                  <p className="text-xs font-semibold text-[#445368]">English</p>
                  <p className="text-[14.5px] leading-[1.7] text-[#0E1F36] whitespace-pre-line">
                    {project.sampleCaption.en}
                  </p>
                  <p className="text-xs text-[#0D7377] pt-2 border-t border-[#D9CFC0]">
                    {project.hashtags.en}
                  </p>
                </div>
              )}

              {(captionMode === 'both' || captionMode === 'ar') && (
                <div
                  dir="rtl"
                  className="p-5 rounded-md border border-[#D9CFC0] bg-[#F6F2EB] space-y-3 text-right font-arabic-text"
                >
                  <p className="text-xs font-semibold text-[#445368]">العربية</p>
                  <p className="text-[14.5px] leading-[1.85] text-[#0E1F36] whitespace-pre-line">
                    {project.sampleCaption.ar}
                  </p>
                  <p className="text-xs text-[#0D7377] pt-2 border-t border-[#D9CFC0]">
                    {project.hashtags.ar}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="p-6 rounded-lg border border-dashed border-[#0D7377]/45 bg-[#F6F2EB] space-y-4">
            <h3 className="text-sm font-semibold text-[#0E1F36]">
              {UI_COPY.modal.placeholdersHeading[lang]}
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
              <div className="space-y-1">
                <dt className="text-xs font-semibold text-[#0D7377]">
                  {UI_COPY.modal.realImageLabel[lang]}
                </dt>
                <dd className="text-[#445368] leading-relaxed">
                  {project.placeholders.realImage[lang]}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-semibold text-[#0D7377]">
                  {UI_COPY.modal.accountLinkLabel[lang]}
                </dt>
                <dd className="text-[#445368] leading-relaxed">
                  {project.placeholders.accountLink[lang]}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-semibold text-[#0D7377]">
                  {UI_COPY.modal.outcomeLabel[lang]}
                </dt>
                <dd className="text-[#445368] leading-relaxed">
                  {project.placeholders.verifiedOutcome[lang]}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
