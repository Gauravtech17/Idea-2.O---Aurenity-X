import React, { useState } from 'react';

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({ items, allowMultiple = false }) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleIndex = (index: number) => {
    if (allowMultiple) {
      if (openIndexes.includes(index)) {
        setOpenIndexes(openIndexes.filter((i) => i !== index));
      } else {
        setOpenIndexes([...openIndexes, index]);
      }
    } else {
      if (openIndexes.includes(index)) {
        setOpenIndexes([]);
      } else {
        setOpenIndexes([index]);
      }
    }
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);
        return (
          <div
            key={index}
            className="border border-gray-200 rounded-xl bg-white overflow-hidden transition-all duration-200 shadow-sm"
          >
            <button
              type="button"
              className="w-full flex justify-between items-center px-5 py-4 text-left font-medium text-gray-800 hover:bg-gray-50 transition-colors"
              onClick={() => toggleIndex(index)}
            >
              <span className="text-sm md:text-base font-semibold text-unionBlue">{item.title}</span>
              <span
                className={`ml-4 flex-shrink-0 text-unionBlue transition-transform duration-200 ${
                  isOpen ? 'transform rotate-180' : ''
                }`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
            <div
              className={`transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-[1000px] border-t border-gray-100' : 'max-h-0'
              } overflow-hidden`}
            >
              <div className="px-5 py-4 text-gray-600 text-sm leading-relaxed bg-gray-50/50">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default Accordion;
