import { Language, SKILLS_DATA, SkillItem, UI_COPY } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface SkillsProps {
  lang: Language;
}

const GROUP_ORDER: Array<SkillItem['group']> = ['creative', 'content', 'technical'];

export function Skills({ lang }: SkillsProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`border-b border-[#D9CFC0] bg-[#F6F2EB] scroll-reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="max-w-2xl space-y-4 mb-12 lg:mb-16">
          <p className="text-sm font-semibold text-[#0D7377]">
            {UI_COPY.skills.index[lang]}
          </p>
          <h2 className="font-editorial balance-text text-[#0E1F36] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.2] font-semibold tracking-tight">
            {UI_COPY.skills.title[lang]}
          </h2>
          <p className="text-[15.5px] leading-[1.7] text-[#445368]">
            {UI_COPY.skills.lead[lang]}
          </p>
        </div>

        <div className="space-y-12">
          {GROUP_ORDER.map((group) => {
            const items = SKILLS_DATA.filter((skill) => skill.group === group);
            return (
              <div key={group} className="space-y-2">
                <h3 className="text-sm font-semibold text-[#0E1F36] pb-3 border-b border-[#0E1F36]/20">
                  {UI_COPY.skills.groups[group][lang]}
                </h3>

                <div className="divide-y divide-[#D9CFC0]">
                  {items.map((skill) => (
                    <article
                      key={skill.id}
                      className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                    >
                      <div className="md:col-span-4 flex items-baseline gap-3">
                        <span className="text-xs font-medium text-[#445368] tabular-nums shrink-0">
                          {skill.index}.
                        </span>
                        <div>
                          <h4 className="text-lg font-semibold text-[#0E1F36]">
                            {skill.name[lang]}
                          </h4>
                          <p className="mt-1 text-xs font-semibold text-[#0D7377]">
                            {skill.level[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="md:col-span-8 space-y-2">
                        <p className="text-[15px] leading-[1.68] text-[#445368]">
                          {skill.description[lang]}
                        </p>
                        <p className="text-sm leading-[1.6] text-[#0E1F36]">
                          <span className="font-semibold">
                            {UI_COPY.skills.relevancePrefix[lang]}{' '}
                          </span>
                          <span className="text-[#445368]">{skill.relevance[lang]}</span>
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
