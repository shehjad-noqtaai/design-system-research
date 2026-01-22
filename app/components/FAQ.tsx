'use client';

import React, { useState } from 'react';

// Chevron icon URL
const chevronDownIcon = "/_next-web/icons/chevron-down.svg";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItemComponent: React.FC<FAQItemProps> = ({ item, isOpen, onToggle }) => {
  return (
    <div className="w-full">
      <div 
        className="bg-surface rounded-[10px] px-5 py-[30px] w-full flex items-end justify-between shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] cursor-pointer transition-shadow hover:shadow-[0px_6px_6px_0px_rgba(0,0,0,0.3)]"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle();
          }
        }}
      >
        <p className="font-brand text-xl font-semibold leading-[28px] text-text flex-1">
          {item.question}
        </p>
        <img
          src={chevronDownIcon}
          alt={isOpen ? 'Collapse' : 'Expand'}
          className={`w-6 h-6 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </div>
      {isOpen && (
        <div className="bg-surface rounded-b-[10px] px-5 pb-5 pt-2 -mt-2 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] border-x border-b border-primary">
          <p className="font-brand text-base font-normal leading-normal text-text">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const styles = {
    button: {
      outline: "bg-surface border border-primary text-primary font-brand text-base font-bold px-5 py-2.5 rounded-[5px] cursor-pointer transition-colors hover:bg-primary hover:text-white"
    }
  };

  const faqs: FAQItem[] = [
    {
      question: 'What is Free Lifetime Maintenance?',
      answer: 'Free Lifetime Maintenance is a program included with every tire purchase at Belle Tire. It provides ongoing tire care services at no additional cost to help maintain your tires and keep you driving safely.'
    },
    {
      question: 'What services are included with Free Lifetime Maintenance?',
      answer: 'The program includes free flat tire repairs, free tire rotations, free alignment checks, free air 24/7, and free road force balancing. All of these services help extend the life of your tires and maintain optimal performance.'
    },
    {
      question: 'Do I need an appointment to use Free Lifetime Maintenance?',
      answer: 'No appointment is required, but we recommend calling ahead or scheduling online to ensure availability. You can also stop by any Belle Tire location when convenient for you.'
    },
    {
      question: 'What qualifies as a free flat repair?',
      answer: 'A free flat repair covers punctures in the tread area of the tire that can be safely patched. If a tire cannot be safely repaired due to damage in the sidewall or shoulder area, replacement may be necessary.'
    },
    {
      question: 'Can I use Free Lifetime Maintenance at any Belle Tire location?',
      answer: 'Yes, Free Lifetime Maintenance services are available at all Belle Tire locations. Simply bring your tires that were purchased from Belle Tire, and our team will provide the maintenance services at no charge.'
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-faq px-[clamp(1rem,15%,18.9375rem)] py-10 w-full flex flex-col gap-10 items-start">
      <div className="flex flex-col gap-10 items-start w-full">
        {/* Title */}
        <h2 className="font-brand text-[40px] font-bold leading-[23px] tracking-[-0.5px] text-text text-center w-full mb-10">
          Frequently Asked Questions
        </h2>

        {/* FAQ Items */}
        <div className="flex flex-col gap-10 items-center w-full">
          {faqs.map((faq, index) => (
            <FAQItemComponent
              key={index}
              item={faq}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>

        {/* Contact Us Button */}
        <div className="flex items-center justify-center w-full">
          <button className={styles.button.outline}>
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
