import { useEffect, useState } from 'react';
import { Check, Copy, Mail, Pencil, RotateCcw } from 'lucide-react';
import {
  ContactDetails,
  DEFAULT_CONTACT_DETAILS,
  Language,
  UI_COPY,
} from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface ContactProps {
  lang: Language;
  contact: ContactDetails;
  onSaveContact: (next: ContactDetails) => void;
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function Contact({ lang, contact, onSaveContact }: ContactProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<ContactDetails>(contact);
  const [savedNotice, setSavedNotice] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [message, setMessage] = useState(UI_COPY.contact.messageDefault[lang]);
  const [msgCopied, setMsgCopied] = useState(false);

  useEffect(() => {
    setDraft(contact);
  }, [contact]);

  useEffect(() => {
    setMessage((prev) => {
      if (
        prev === UI_COPY.contact.messageDefault.en ||
        prev === UI_COPY.contact.messageDefault.ar
      ) {
        return UI_COPY.contact.messageDefault[lang];
      }
      return prev;
    });
  }, [lang]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveContact({
      email: draft.email.trim() || DEFAULT_CONTACT_DETAILS.email,
      phone: draft.phone.trim(),
      location: draft.location.trim(),
      linkedin: draft.linkedin.trim(),
      instagram: draft.instagram.trim(),
      portfolioLink: draft.portfolioLink.trim(),
      university: draft.university.trim(),
      graduationYear: draft.graduationYear.trim(),
    });
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleReset = () => {
    setDraft(DEFAULT_CONTACT_DETAILS);
    onSaveContact(DEFAULT_CONTACT_DETAILS);
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const composeBody = () => {
    const lines = [
      message.trim(),
      '',
      senderName.trim() ? `${lang === 'en' ? 'Name' : 'الاسم'}: ${senderName.trim()}` : '',
      senderOrg.trim() ? `${lang === 'en' ? 'Team' : 'الجهة'}: ${senderOrg.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const mailtoSubject = encodeURIComponent(
    lang === 'en'
      ? 'Junior Social Media Specialist — Thahabi'
      : 'فرصة أخصائي تواصل اجتماعي مبتدئ — ذهبي'
  );
  const mailtoHref = `mailto:${encodeURIComponent(
    contact.email
  )}?subject=${mailtoSubject}&body=${encodeURIComponent(composeBody())}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composeBody());
      setMsgCopied(true);
      window.setTimeout(() => setMsgCopied(false), 2200);
    } catch {
      setMsgCopied(false);
    }
  };

  const detailRows = [
    {
      key: 'email' as const,
      label: UI_COPY.contact.labels.email[lang],
      value: contact.email,
      placeholder: DEFAULT_CONTACT_DETAILS.email,
      href: `mailto:${contact.email}`,
      dir: 'ltr' as const,
    },
    {
      key: 'phone' as const,
      label: UI_COPY.contact.labels.phone[lang],
      value: contact.phone,
      placeholder: UI_COPY.contact.placeholderValues.phone[lang],
      href: contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, '')}` : undefined,
      dir: 'ltr' as const,
    },
    {
      key: 'location' as const,
      label: UI_COPY.contact.labels.location[lang],
      value: contact.location,
      placeholder: UI_COPY.contact.placeholderValues.location[lang],
      href: undefined,
      dir: undefined,
    },
    {
      key: 'linkedin' as const,
      label: UI_COPY.contact.labels.linkedin[lang],
      value: contact.linkedin,
      placeholder: UI_COPY.contact.placeholderValues.linkedin[lang],
      href: contact.linkedin ? normalizeUrl(contact.linkedin) : undefined,
      dir: 'ltr' as const,
    },
    {
      key: 'instagram' as const,
      label: UI_COPY.contact.labels.instagram[lang],
      value: contact.instagram,
      placeholder: UI_COPY.contact.placeholderValues.instagram[lang],
      href:
        contact.instagram && contact.instagram.includes('.')
          ? normalizeUrl(contact.instagram)
          : undefined,
      dir: 'ltr' as const,
    },
    {
      key: 'portfolioLink' as const,
      label: UI_COPY.contact.labels.portfolioLink[lang],
      value: contact.portfolioLink,
      placeholder: UI_COPY.contact.placeholderValues.portfolioLink[lang],
      href: contact.portfolioLink ? normalizeUrl(contact.portfolioLink) : undefined,
      dir: 'ltr' as const,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className={`bg-[#0E1F36] text-[#F6F2EB] scroll-reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#64C6C9]">
                {UI_COPY.contact.index[lang]}
              </p>
              <h2 className="font-editorial balance-text text-[#FCFBF8] text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.18] font-semibold tracking-tight">
                {UI_COPY.contact.title[lang]}
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-[#B8C3D2] max-w-[56ch]">
                {UI_COPY.contact.lead[lang]}
              </p>
            </div>

            {!editing ? (
              <div className="space-y-6">
                <dl className="divide-y divide-white/15 border-y border-white/15">
                  {detailRows.map((row) => (
                    <div
                      key={row.key}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                    >
                      <dt className="text-xs font-medium text-[#B8C3D2] shrink-0">
                        {row.label}
                      </dt>
                      <dd className="text-sm min-w-0">
                        {row.value ? (
                          row.href ? (
                            <a
                              href={row.href}
                              target={row.href.startsWith('http') ? '_blank' : undefined}
                              rel={
                                row.href.startsWith('http')
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              dir={row.dir}
                              className="font-medium text-[#FCFBF8] hover:text-[#64C6C9] underline underline-offset-4 decoration-white/25 hover:decoration-[#64C6C9] transition-colors break-all"
                            >
                              {row.value}
                            </a>
                          ) : (
                            <span dir={row.dir} className="font-medium text-[#FCFBF8]">
                              {row.value}
                            </span>
                          )
                        ) : (
                          <span className="text-[#B8C3D2]/80 italic">{row.placeholder}</span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] text-sm font-semibold text-[#FCFBF8] border border-white/25 hover:border-[#64C6C9] hover:text-[#64C6C9] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Pencil className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.contact.editBtn[lang]}</span>
                  </button>

                  {savedNotice && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64C6C9]">
                      <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{UI_COPY.contact.savedNotice[lang]}</span>
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSave}
                className="p-6 rounded-lg bg-[#182F4D] border border-white/15 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(
                    [
                      { key: 'email', type: 'email', dir: 'ltr' },
                      { key: 'phone', type: 'tel', dir: 'ltr' },
                      { key: 'location', type: 'text', dir: undefined },
                      { key: 'linkedin', type: 'text', dir: 'ltr' },
                      { key: 'instagram', type: 'text', dir: 'ltr' },
                      { key: 'portfolioLink', type: 'text', dir: 'ltr' },
                      { key: 'university', type: 'text', dir: undefined },
                      { key: 'graduationYear', type: 'text', dir: 'ltr' },
                    ] as const
                  ).map((field) => (
                    <label key={field.key} className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#B8C3D2]">
                        {UI_COPY.contact.labels[field.key][lang]}
                      </span>
                      <input
                        type={field.type}
                        dir={field.dir}
                        value={draft[field.key]}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 min-h-[42px] text-sm rounded-md bg-[#0E1F36] border border-white/20 text-[#FCFBF8] placeholder:text-[#B8C3D2]/50 focus:border-[#64C6C9] focus:outline-none"
                      />
                    </label>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2 min-h-[42px] text-sm font-semibold rounded-md bg-[#0D7377] hover:bg-[#0A5B5E] text-[#FCFBF8] transition-colors cursor-pointer"
                  >
                    {UI_COPY.contact.saveBtn[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(contact);
                      setEditing(false);
                    }}
                    className="px-4 py-2 min-h-[42px] text-sm font-medium rounded-md border border-white/20 text-[#F6F2EB] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {UI_COPY.contact.cancelBtn[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[42px] text-xs font-medium text-[#B8C3D2] hover:text-[#FCFBF8] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{UI_COPY.contact.resetBtn[lang]}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-lg bg-[#FCFBF8] text-[#0E1F36] space-y-6">
              <div className="space-y-2">
                <h3 className="font-editorial text-2xl font-semibold text-[#0E1F36]">
                  {UI_COPY.contact.composerHeading[lang]}
                </h3>
                <p className="text-sm leading-relaxed text-[#445368]">
                  {UI_COPY.contact.composerSub[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#0E1F36]">
                    {UI_COPY.contact.senderName[lang]}
                  </span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={lang === 'en' ? 'Hiring manager name' : 'اسم مسؤول التوظيف'}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-md bg-[#F6F2EB] border border-[#D9CFC0] text-[#0E1F36] placeholder:text-[#445368]/60 focus:border-[#0D7377] focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#0E1F36]">
                    {UI_COPY.contact.senderOrg[lang]}
                  </span>
                  <input
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder={lang === 'en' ? 'Thahabi' : 'ذهبي'}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-md bg-[#F6F2EB] border border-[#D9CFC0] text-[#0E1F36] placeholder:text-[#445368]/60 focus:border-[#0D7377] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0E1F36]">
                  {UI_COPY.contact.messageLabel[lang]}
                </span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-3 text-sm leading-relaxed rounded-md bg-[#F6F2EB] border border-[#D9CFC0] text-[#0E1F36] focus:border-[#0D7377] focus:outline-none resize-y"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[48px] text-sm font-semibold rounded-md bg-[#0D7377] hover:bg-[#0A5B5E] text-[#FCFBF8] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{UI_COPY.contact.openMailBtn[lang]}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] text-sm font-semibold rounded-md border border-[#D9CFC0] text-[#0E1F36] hover:border-[#0D7377] hover:text-[#0D7377] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {msgCopied ? (
                    <Check className="w-4 h-4 shrink-0 text-[#0D7377]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {msgCopied
                      ? UI_COPY.contact.msgCopied[lang]
                      : UI_COPY.contact.copyMsgBtn[lang]}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
