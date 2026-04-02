import React from "react";
import Image from "next/image";
import { Container } from "./Container";
import { siteContent } from "@/data/siteContent";

export const Founder: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-zinc-950 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-4 border-2 border-gray-200 dark:border-zinc-800 rounded-sm translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
            <div className="relative aspect-[4/5] bg-gray-200 dark:bg-zinc-800 rounded-sm overflow-hidden shadow-2xl">
              <Image
                src="/professional_lawyer_hero.png"
                alt={siteContent.founder}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            {/* Signature / Name Overlay */}
            <div className="absolute bottom-8 -right-8 bg-white dark:bg-zinc-900 p-6 shadow-xl border border-gray-100 dark:border-zinc-800">
               <p className="text-sm font-handwriting text-gray-400 dark:text-zinc-600 mb-1 select-none">
                Principal Consultant
              </p>
              <h4 className="text-xl font-bold text-gray-900 dark:text-zinc-50 leading-none">
                {siteContent.founder}
              </h4>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500 dark:text-zinc-400">
                Leadership
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-zinc-50">
                Legal Excellence Built on <br />
                <span className="italic text-gray-400">Integrity & Expertise</span>
              </h2>
            </div>

            <div className="flex flex-col gap-6 text-lg text-gray-600 dark:text-zinc-400 leading-relaxed">
              {siteContent.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="text-base italic italic font-medium pt-4 border-l-4 border-gray-900 dark:border-zinc-100 pl-6">
                "{siteContent.tagline}"
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-200 dark:border-zinc-900">
              <div className="flex flex-col gap-2">
                <h5 className="font-bold text-gray-900 dark:text-zinc-50 uppercase tracking-widest text-xs">
                  Academic Credentials
                </h5>
                <ul className="text-sm text-gray-500 dark:text-zinc-500 space-y-1">
                  {siteContent.credentials.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2">
                <h5 className="font-bold text-gray-900 dark:text-zinc-50 uppercase tracking-widest text-xs">
                  Professional Memberships
                </h5>
                <ul className="text-sm text-gray-500 dark:text-zinc-500 space-y-1">
                  {siteContent.memberships.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
