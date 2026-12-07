import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/institutionData';

export const FaqAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question} className="transition-colors">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F2F7FC]/70 transition-colors min-h-[52px]"
            >
              <span className="text-sm sm:text-base font-semibold text-[#102B50]">
                {String(index + 1).padStart(2, '0')}. {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#16845B] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm text-[#333333] leading-relaxed bg-[#F2F7FC]/40">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
