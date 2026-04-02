import React from "react";
import { Container } from "./Container";

export const TrustStrip: React.FC = () => {
  const trusts = [
    { label: "Patna High Court", sub: "Regd. Advocate" },
    { label: "Income Tax Tribunal", sub: "Authorized Rep" },
    { label: "GST Council", sub: "Compliance Expert" },
    { label: "MSME Advisor", sub: "Business Growth" },
  ];

  return (
    <div className="bg-gray-900 dark:bg-zinc-100 py-10 overflow-hidden">
      <Container>
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4">
          {trusts.map((trust, index) => (
            <div key={index} className="flex flex-col items-center md:items-start group transition-all duration-300">
              <span className="text-white dark:text-black text-sm md:text-base font-bold uppercase tracking-widest mb-1 group-hover:translate-x-1 transition-transform">
                {trust.label}
              </span>
              <div className="h-[2px] w-8 bg-gray-600 dark:bg-zinc-300 mb-2 group-hover:w-12 transition-all" />
              <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold uppercase tracking-[0.2em]">
                {trust.sub}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
