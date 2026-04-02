"use client";

import React, { useState } from "react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { faqs } from "@/data/faq";
import { cn } from "@/lib/utils";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItemComponent: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 dark:border-zinc-800 last:border-0">
      <button
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className={cn(
          "text-lg font-bold transition-colors duration-300",
          isOpen ? "text-gray-900 dark:text-zinc-50" : "text-gray-600 dark:text-zinc-400 group-hover:text-gray-900 dark:group-hover:text-zinc-200"
        )}>
          {question}
        </span>
        <div className={cn(
          "flex-shrink-0 ml-4 h-8 w-8 rounded-full border flex items-center justify-center transition-all duration-300",
          isOpen 
            ? "bg-gray-900 border-gray-900 text-white dark:bg-zinc-100 dark:border-zinc-100 dark:text-black rotate-180" 
            : "border-gray-200 dark:border-zinc-800 text-gray-400"
        )}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      
      <div 
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0"
        )}
      >
        <p className="text-gray-600 dark:text-zinc-400 leading-relaxed text-base">
          {answer}
        </p>
      </div>
    </div>
  );
};

export const FAQAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white dark:bg-black">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Header Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <SectionTitle 
              title="Frequently Asked Questions"
              subtitle="Clear answers to common legal and tax queries to help you navigate complex requirements with confidence."
              align="left"
              className="mb-0"
            />
            <div className="mt-8 p-8 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-sm">
              <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 dark:text-zinc-50 mb-3">
                Still have questions?
              </h4>
              <p className="text-xs text-gray-500 dark:text-zinc-500 mb-6 leading-relaxed">
                If you can't find the answer you're looking for, our specialists are ready to provide a detailed consultation.
              </p>
              <a 
                href="#contact" 
                className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-zinc-100 border-b-2 border-gray-900 dark:border-zinc-100 pb-1 hover:opacity-70 transition-opacity"
              >
                Message Specialist
              </a>
            </div>
          </div>

          {/* Accordion Column */}
          <div className="lg:col-span-8 flex flex-col">
            {faqs.map((faq, index) => (
              <FAQItemComponent
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
