'use client';

import { useState } from 'react';
import type { FaqItem } from '@/components/seo/JsonLd';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const open = openIndex === i;
        const panelId = `faq-panel-${i}`;
        const buttonId = `faq-button-${i}`;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border-[3px] border-ink bg-paper transition-shadow ${
              open ? 'comic-panel-sm' : 'shadow-[3px_3px_0_#1f1a17]'
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
                className="flex w-full items-center gap-3 px-5 py-4 text-left"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-brand font-display text-base text-ink">
                  Q
                </span>
                <span className="font-display text-lg leading-snug text-ink sm:text-xl">
                  {item.question}
                </span>
                <span
                  className={`ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink transition-transform duration-200 ${
                    open ? 'rotate-45 bg-blush' : 'bg-paper-deep'
                  }`}
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 1v12M1 7h12"
                      stroke="#1f1a17"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!open}
            >
              <div className="flex gap-3 px-5 pb-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-blush-soft font-display text-base text-ink">
                  A
                </span>
                <p className="pt-1 leading-7 text-ink-soft">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
