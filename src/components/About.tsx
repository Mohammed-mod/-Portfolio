import { useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import { ContactDetails, Language, UI_COPY } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface AboutProps {
  lang: Language;
  contact: ContactDetails;
  portraitUrl: string | null;
  onPortraitChange: (dataUrl: string | null) => void;
}

export function About({ lang, contact, portraitUrl, onPortraitChange }: AboutProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError(
        lang === 'en' ? 'Please select an image file.' : 'يرجى اختيار ملف صورة صالح.'
      );
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setUploadError(
        lang === 'en'
          ? 'Please choose an image under 2.5 MB.'
          : 'يرجى اختيار صورة بحجم أقل من 2.5 ميجابايت.'
      );
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPortraitChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <section
      id="about"
      ref={ref}
      className={`border-b border-[#D9CFC0] bg-[#FCFBF8] scroll-reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-semibold text-[#0D7377]">
              {UI_COPY.about.index[lang]}
            </p>
            <h2 className="font-editorial balance-text text-[#0E1F36] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-semibold tracking-tight">
              {UI_COPY.about.title[lang]}
            </h2>

            <div className="space-y-5 pt-2">
              {UI_COPY.about.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-[15.5px] leading-[1.75] text-[#445368] max-w-[65ch]"
                >
                  {para[lang]}
                </p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#D9CFC0] bg-[#F6F2EB]">
                {portraitUrl ? (
                  <img
                    src={portraitUrl}
                    alt={UI_COPY.fullName[lang]}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#ECE5D8]">
                    <div
                      className="w-20 h-20 rounded-full border border-[#0E1F36]/20 bg-[#FCFBF8] flex items-center justify-center mb-4"
                      aria-hidden="true"
                    >
                      <span className="font-editorial text-2xl font-semibold text-[#0E1F36]">
                        {lang === 'en' ? 'ME' : 'م'}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#0E1F36]">
                      {UI_COPY.about.portraitLabel[lang]}
                    </p>
                    <p className="mt-1 text-xs text-[#445368]">
                      {UI_COPY.about.portraitNote[lang]}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold text-[#0E1F36] border border-[#D9CFC0] rounded-md bg-[#FCFBF8] hover:border-[#0D7377] hover:text-[#0D7377] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ImagePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {portraitUrl
                      ? UI_COPY.about.portraitChange[lang]
                      : UI_COPY.about.portraitAction[lang]}
                  </span>
                </button>
                {portraitUrl && (
                  <button
                    type="button"
                    onClick={() => onPortraitChange(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#445368] hover:text-[#0E1F36] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.about.portraitRemove[lang]}</span>
                  </button>
                )}
              </div>
              {uploadError && (
                <p className="text-xs text-red-700" role="alert">
                  {uploadError}
                </p>
              )}
            </div>

            <div className="pt-6 border-t border-[#D9CFC0]">
              <h3 className="text-sm font-semibold text-[#0E1F36] mb-4">
                {UI_COPY.about.educationTitle[lang]}
              </h3>
              <dl className="divide-y divide-[#ECE5D8]">
                <div className="py-3 flex flex-col gap-0.5">
                  <dt className="text-xs text-[#445368]">{UI_COPY.about.degreeLabel[lang]}</dt>
                  <dd className="text-sm font-semibold text-[#0E1F36]">
                    {UI_COPY.about.degreeValue[lang]}
                  </dd>
                </div>
                <div className="py-3 flex flex-col gap-0.5">
                  <dt className="text-xs text-[#445368]">{UI_COPY.about.universityLabel[lang]}</dt>
                  <dd
                    className={`text-sm ${
                      contact.university
                        ? 'font-medium text-[#0E1F36]'
                        : 'text-[#445368] italic'
                    }`}
                  >
                    {contact.university || UI_COPY.about.universityPlaceholder[lang]}
                  </dd>
                </div>
                <div className="py-3 flex flex-col gap-0.5">
                  <dt className="text-xs text-[#445368]">{UI_COPY.about.yearLabel[lang]}</dt>
                  <dd
                    className={`text-sm tabular-nums ${
                      contact.graduationYear
                        ? 'font-medium text-[#0E1F36]'
                        : 'text-[#445368] italic'
                    }`}
                  >
                    {contact.graduationYear || UI_COPY.about.yearPlaceholder[lang]}
                  </dd>
                </div>
                <div className="py-3 flex flex-col gap-0.5">
                  <dt className="text-xs text-[#445368]">{UI_COPY.about.targetRoleLabel[lang]}</dt>
                  <dd className="text-sm font-semibold text-[#0D7377]">
                    {UI_COPY.about.targetRoleValue[lang]}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
