import React from "react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { ServiceCard } from "./ServiceCard";
import { services } from "@/data/services";

export const ServicesGrid: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white dark:bg-black">
      <Container>
        <SectionTitle 
          title="Our Professional Expertise"
          subtitle="Comprehensive legal and tax solutions designed to protect your interests and optimize your financial strategy."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              index={index} 
            />
          ))}
        </div>

        <div className="mt-20 p-12 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <h4 className="text-xl font-bold text-gray-900 dark:text-zinc-50 mb-2">
              Need a Customized Solution?
            </h4>
            <p className="text-sm text-gray-600 dark:text-zinc-400">
              Our experts are ready to analyze your specific situation and provide a tailored strategy that meets your unique legal and tax requirements.
            </p>
          </div>
          <a 
            href="#contact" 
            className="whitespace-nowrap px-8 py-4 bg-gray-900 dark:bg-zinc-100 text-white dark:text-black font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-gray-800 dark:hover:bg-zinc-200 transition-all"
          >
            Schedule Consultation
          </a>
        </div>
      </Container>
    </section>
  );
};
