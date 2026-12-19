import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { BRAND, buildMailtoUrl, buildWhatsAppUrl, SOCIAL_LINKS } from '../data/brand';
import { SERVICES } from '../data/services';
import { checkHttpUrl } from '../lib/validation';
import { useSeo } from '../hooks/useSeo';

export function ContactPage() {
  useSeo({
    title: 'Contact & Project Brief',
    description:
      'Start a project with MONTRILOGE via WhatsApp or email using our guided project brief. No website contact form or inbox.',
  });

  const [params] = useSearchParams();
  const [projectType, setProjectType] = useState(params.get('service') || SERVICES[0].title);
  const [budgetRange, setBudgetRange] = useState('To be discussed after scope review');
  const [timeline, setTimeline] = useState('Flexible / Standard');
  const [referenceLink, setReferenceLink] = useState('');
  const [requirements, setRequirements] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const briefText = [
    'Hello MONTRILOGE,',
    '',
    'I would like to discuss a new project:',
    `• Project Type: ${projectType}`,
    `• Budget Range / Info: ${budgetRange}`,
    `• Desired Timeline: ${timeline}`,
    referenceLink.trim() ? `• Reference Link: ${referenceLink.trim()}` : null,
    '',
    `Requirements:\n${requirements.trim() || '(To be shared in chat)'}`,
    additionalNotes.trim() ? `\nAdditional Notes:\n${additionalNotes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handlePrepareBrief = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requirements.trim()) {
      setError('Please describe your project requirements briefly before preparing your message.');
      return;
    }
    if (referenceLink.trim() && !checkHttpUrl(referenceLink)) {
      setError('Reference link must begin with https:// or http://.');
      return;
    }
    setError(null);
    setGenerated(true);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24">
      <div className="max-w-3xl mb-14">
        <p className="text-xs text-[#9996A2] mb-3">Contact & Inquiries</p>
        <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-5">
          Direct communication. No inbox layers.
        </h1>
        <p className="text-base text-[#9996A2] leading-relaxed">
          MONTRILOGE communicates directly through WhatsApp and email. Complete the guided brief
          below to generate a prefilled message that opens your chosen app—nothing is sent
          automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Guided Brief Builder */}
        <div className="lg:col-span-7 border border-white/10 bg-[#121419] p-7 sm:p-8">
          <h2 className="text-xl font-semibold text-white mb-6">Guided Project Brief</h2>
          <form onSubmit={handlePrepareBrief} className="space-y-5">
            <div>
              <label htmlFor="brief-type" className="block text-xs text-[#9996A2] mb-1.5">
                Project Type
              </label>
              <select
                id="brief-type"
                value={projectType}
                onChange={(e) => {
                  setProjectType(e.target.value);
                  setGenerated(false);
                }}
                className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white focus:border-[#287BFF]"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title} ({s.availability})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="brief-budget" className="block text-xs text-[#9996A2] mb-1.5">
                  Budget Range or Information
                </label>
                <input
                  id="brief-budget"
                  type="text"
                  maxLength={120}
                  value={budgetRange}
                  onChange={(e) => {
                    setBudgetRange(e.target.value);
                    setGenerated(false);
                  }}
                  placeholder="e.g., $500–$1,500 or PKR budget"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white focus:border-[#287BFF]"
                />
              </div>
              <div>
                <label htmlFor="brief-timeline" className="block text-xs text-[#9996A2] mb-1.5">
                  Desired Timeline
                </label>
                <input
                  id="brief-timeline"
                  type="text"
                  maxLength={120}
                  value={timeline}
                  onChange={(e) => {
                    setTimeline(e.target.value);
                    setGenerated(false);
                  }}
                  placeholder="e.g., 3–4 weeks"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white focus:border-[#287BFF]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="brief-reqs" className="block text-xs text-[#9996A2] mb-1.5">
                Requirements *
              </label>
              <textarea
                id="brief-reqs"
                rows={4}
                required
                maxLength={1500}
                value={requirements}
                onChange={(e) => {
                  setRequirements(e.target.value);
                  setGenerated(false);
                }}
                placeholder="Describe goals, pages/screens, target audience, and any key features..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white placeholder:text-[#55565F] focus:border-[#287BFF]"
              />
            </div>

            <div>
              <label htmlFor="brief-ref" className="block text-xs text-[#9996A2] mb-1.5">
                Reference Link (Optional)
              </label>
              <input
                id="brief-ref"
                type="url"
                maxLength={300}
                value={referenceLink}
                onChange={(e) => {
                  setReferenceLink(e.target.value);
                  setGenerated(false);
                }}
                placeholder="https://example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white placeholder:text-[#55565F] focus:border-[#287BFF]"
              />
            </div>

            <div>
              <label htmlFor="brief-notes" className="block text-xs text-[#9996A2] mb-1.5">
                Additional Notes (Optional)
              </label>
              <textarea
                id="brief-notes"
                rows={2}
                maxLength={800}
                value={additionalNotes}
                onChange={(e) => {
                  setAdditionalNotes(e.target.value);
                  setGenerated(false);
                }}
                placeholder="Any constraints, languages, or existing assets..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white placeholder:text-[#55565F] focus:border-[#287BFF]"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#D0D1D0] border border-white/20 bg-[#1B1E26] p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="px-6 py-3 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors cursor-pointer"
            >
              Prepare Prefilled Message
            </button>
          </form>

          {generated && (
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <p className="text-xs text-white font-medium">
                Ready to send — choose WhatsApp or email to open your app
              </p>
              <pre className="p-4 bg-[#090A0C] border border-white/10 text-xs text-[#9996A2] whitespace-pre-wrap font-mono leading-relaxed">
                {briefText}
              </pre>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(briefText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open in WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={buildMailtoUrl(`MONTRILOGE Project Brief: ${projectType}`, briefText)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
              </div>
              <p className="text-[11px] text-[#55565F]">
                Note: Opening your app does not guarantee the message was sent. Please review and
                press send inside WhatsApp or email.
              </p>
            </div>
          )}
        </div>

        {/* Direct Contacts & Socials */}
        <div className="lg:col-span-5 space-y-8">
          <div className="border border-white/10 bg-[#121419] p-7 space-y-5">
            <h2 className="text-lg font-semibold text-white">Official Direct Channels</h2>
            <div className="space-y-4 text-sm">
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-4 border border-white/10 bg-[#090A0C] hover:border-[#287BFF]/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#287BFF]" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">WhatsApp / Phone</p>
                    <p className="text-xs text-[#9996A2] font-mono tabular-nums">{BRAND.whatsappNumber}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9996A2]" aria-hidden="true" />
              </a>

              <a
                href={BRAND.emailHref}
                className="flex items-center justify-between gap-3 p-4 border border-white/10 bg-[#090A0C] hover:border-[#287BFF]/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#287BFF]" aria-hidden="true" />
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <p className="text-xs text-[#9996A2]">{BRAND.email}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9996A2]" aria-hidden="true" />
              </a>
            </div>
            <p className="text-xs text-[#55565F]">Location: {BRAND.country} · International remote collaboration</p>
          </div>

          <div className="border border-white/10 bg-[#121419] p-7">
            <h2 className="text-lg font-semibold text-white mb-4">Official Social Accounts</h2>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2 border border-white/10 bg-[#090A0C] text-[#D0D1D0] hover:border-[#287BFF]/60 hover:text-white transition-colors"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#9996A2]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
