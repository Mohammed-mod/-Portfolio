import { useState } from 'react';
import { ArrowDownRight, ArrowDownLeft, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { HERO_MEDIA, Language, UI_COPY } from '../data/portfolioData';

interface HeroProps {
  lang: Language;
}

export function Hero({ lang }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isRtl = lang === 'ar';
  const ArrowPrimary = isRtl ? ArrowUpLeft : ArrowUpRight;
  const ArrowSecondary = isRtl ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="home"
      className="border-b border-[#D9CFC0] bg-[#F6F2EB]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#0D7377] animate-fade-up">
                {UI_COPY.hero.kicker[lang]}
              </p>

              <h1 className="font-editorial balance-text text-[#0E1F36] font-semibold tracking-tight leading-[1.12] text-[clamp(2.25rem,4.4vw,3.65rem)] animate-fade-up-delay-1">
                {UI_COPY.hero.headline[lang]}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.7] text-[#445368] max-w-[60ch] animate-fade-up-delay-2">
                {UI_COPY.hero.lead[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 animate-fade-up-delay-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] rounded-md bg-[#0D7377] text-[#FCFBF8] text-sm font-semibold hover:bg-[#0A5B5E] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowPrimary className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0E1F36] hover:text-[#0D7377] underline underline-offset-8 decoration-[#D9CFC0] hover:decoration-[#0D7377] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                <ArrowSecondary className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] rounded-lg overflow-hidden bg-[#ECE5D8] border border-[#D9CFC0]">
              {!imgFailed ? (
                <img
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt[lang]}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#0E1F36] text-[#F6F2EB]">
                  <span className="font-editorial text-4xl font-semibold tracking-tight">
                    ME
                  </span>
                  <span className="mt-3 text-sm text-[#B8C3D2]">
                    {UI_COPY.fullName[lang]}
                  </span>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs text-[#445368]">
              {HERO_MEDIA.caption[lang]}
            </p>
          </div>
        </div>

        <dl className="mt-12 lg:mt-16 pt-8 border-t border-[#D9CFC0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
          {UI_COPY.hero.facts.map((fact) => (
            <div key={fact.label.en} className="space-y-1">
              <dt className="text-xs font-medium text-[#445368]">
                {fact.label[lang]}
              </dt>
              <dd className="text-base font-semibold text-[#0E1F36]">
                {fact.value[lang]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
