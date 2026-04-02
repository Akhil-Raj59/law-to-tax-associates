import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { PrimaryButton } from "./PrimaryButton";
import { siteContent } from "@/data/siteContent";

export const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/91${siteContent.contact.whatsapp}`;

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white dark:bg-black pt-16">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50 dark:bg-zinc-900/50 -skew-x-12 translate-x-1/4 hidden lg:block" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500 dark:text-zinc-400">
                Established Excellence
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-zinc-50 leading-[1.1]">
                Expert Legal & <br />
                <span className="text-gray-400 dark:text-zinc-500 underline decoration-gray-200 dark:decoration-zinc-800 underline-offset-8 transition-colors hover:text-gray-900 dark:hover:text-zinc-100">Tax Advocacy</span>
              </h1>
            </div>

            <p className="text-lg md:text-xl text-gray-600 dark:text-zinc-400 leading-relaxed max-w-xl">
              Led by <span className="font-bold text-gray-900 dark:text-zinc-100">{siteContent.founder}</span>, we provide strategic legal counsel and precise tax consultancy tailored to your unique requirements in {siteContent.contact.location}.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <PrimaryButton 
                as={Link} 
                href={`tel:${siteContent.contact.phone}`}
                size="lg"
                className="group shadow-xl shadow-gray-200 dark:shadow-none"
              >
                <span>Consult with Specialist</span>
                <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </PrimaryButton>
              
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-green-600 border-2 border-green-600 rounded-sm hover:bg-green-600 hover:text-white transition-all duration-300"
              >
                <svg className="mr-3 w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412 0 6.556-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.171c1.589.945 3.554 1.443 5.548 1.444 5.756 0 10.438-4.682 10.44-10.44.001-2.79-1.085-5.412-3.056-7.382s-4.592-3.058-7.382-3.058c-5.758 0-10.44 4.681-10.44 10.44-.001 1.954.512 3.86 1.482 5.515l-1.011 3.692 3.819-1.011zM17.472 14.382c-.301-.15-.1.78-.1c.301-.15-1.767-.885-3.054-2.059-.446-.406-.74-.844-.827-1.1s-.01-.393.07-.492c.08-.099.301-.351.452-.527.15-.176.201-.301.301-.502.1-.201.05-.376-.025-.526-.075-.151-.676-1.631-.926-2.235-.244-.589-.493-.51-.676-.519-.176-.01-.376-.01-.577-.01-.201 0-.527.075-.802.376-.276.301-1.052 1.028-1.052 2.508s1.077 2.91 1.227 3.111c.15.201 2.12 3.237 5.136 4.537.717.309 1.277.494 1.714.633.721.23 1.378.197 1.897.12.579-.085 1.767-.721 2.018-1.415.251-.693.251-1.289.176-1.414-.076-.125-.276-.201-.577-.352z"/>
                </svg>
                WhatsApp Advisor
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-6 border-t border-gray-100 dark:border-zinc-900">
              {siteContent.statistics.map((stat, index) => (
                <div key={index} className="flex flex-col">
                  <span className="text-2xl font-bold text-gray-900 dark:text-zinc-50">{stat.value}</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Content */}
          <div className="relative h-[500px] lg:h-[700px] animate-in fade-in zoom-in duration-1000">
            <div className="absolute inset-0 bg-gray-200 dark:bg-zinc-800 rounded-sm overflow-hidden shadow-2xl">
              {/* Image component used with absolute positioning to fill container */}
              <Image
                src="/professional_lawyer_hero.png"
                alt={siteContent.founder}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                priority
              />
            </div>
            
            {/* Trust Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-zinc-900 p-8 shadow-xl rounded-sm border border-gray-100 dark:border-zinc-800 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-gray-900 dark:bg-zinc-100 flex items-center justify-center">
                   <svg className="w-6 h-6 text-white dark:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-zinc-50">Certified Consultant</h4>
                  <p className="text-xs text-gray-500">Patna High Court & ITAT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
