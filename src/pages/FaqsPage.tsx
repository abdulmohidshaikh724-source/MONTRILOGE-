import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, type FaqItem } from '../data/faqs';
import { useSeo } from '../hooks/useSeo';

const CATEGORIES: ('All' | FaqItem['category'])[] = [
  'All',
  'General',
  'Services & Pricing',
  'Digital Store & Orders',
  'Accounts & Delivery',
  'Portfolio & Demos',
];

export function FaqsPage() {
  useSeo({
    title: 'FAQs',
    description:
      'Answers about MONTRILOGE services, individual quotations, manual WhatsApp ordering, currency conversion, accounts, and portfolio demos.',
  });

  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [openKey, setOpenKey] = useState<string | null>(FAQS[0].question);

  const visible = category === 'All' ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <div className="max-w-[1000px] mx-auto px-6 py-16 lg:py-24">
      <div className="mb-10">
        <p className="text-xs text-[#9996A2] mb-3">Support & Clarity</p>
        <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-4">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter FAQs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              category === cat
                ? 'bg-[#287BFF] border-[#287BFF] text-white'
                : 'border-white/15 text-[#9996A2] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="divide-y divide-white/10 border-y border-white/10">
        {visible.map((item) => {
          const isOpen = openKey === item.question;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenKey(isOpen ? null : item.question)}
                className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
              >
                <div>
                  <p className="text-xs text-[#9996A2] mb-1">{item.category}</p>
                  <span className="text-base font-medium text-white group-hover:text-[#287BFF] transition-colors">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#9996A2] shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-white' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <p className="pb-6 text-sm text-[#9996A2] leading-relaxed max-w-3xl">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
