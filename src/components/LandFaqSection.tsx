import { useState } from 'react';
import { Plus } from 'lucide-react';
import { landFaqs } from '../data/content';

export default function LandFaqSection() {
  const [openId, setOpenId] = useState<string | null>(landFaqs[0].id);

  return (
    <div className="divide-y divide-sand border-y border-sand">
      {landFaqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="py-5">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${faq.id}`}
              className="flex w-full items-start justify-between gap-4 text-left focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
            >
              <span className="font-serif text-xl leading-snug font-medium text-forest sm:text-2xl">
                {faq.question}
              </span>
              <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-strong bg-ivory-card text-forest transition-colors">
                <Plus
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                />
              </span>
            </button>
            <div
              id={`faq-panel-${faq.id}`}
              data-open={isOpen}
              aria-hidden={!isOpen}
              className="faq-panel"
            >
              <div>
                <p className="pt-3 pr-8 text-sm leading-relaxed text-charcoal-muted">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
