import React from "react";
import Link from "next/link";
import { Container } from "./Container";
import { siteContent } from "@/data/siteContent";
import { services } from "@/data/services";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-zinc-950 border-t border-gray-200 dark:border-zinc-800 pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Mission */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex flex-col">
              <span className="text-2xl font-bold tracking-tighter text-gray-900 dark:text-zinc-50 leading-tight">
                {siteContent.name}
              </span>
              <span className="text-xs uppercase tracking-widest text-gray-500 font-semibold">
                {siteContent.designation}
              </span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed max-w-xs">
              Providing superior legal and tax consultancy services with a focus on integrity, excellence, and outcome-oriented strategies.
            </p>
          </div>

          {/* Quick Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-zinc-50 mb-6">
              Our Services
            </h4>
            <ul className="flex flex-col gap-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link 
                    href={`#services`} 
                    className="text-sm text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-zinc-50 mb-6">
              Contact Details
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Phone</span>
                <Link href={`tel:${siteContent.contact.phone}`} className="text-sm text-gray-900 dark:text-zinc-50 font-medium">
                  +91 {siteContent.contact.phone}
                </Link>
              </li>
              <li className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Email</span>
                <Link href={`mailto:${siteContent.contact.email}`} className="text-sm text-gray-900 dark:text-zinc-50 font-medium">
                  {siteContent.contact.email}
                </Link>
              </li>
              <li className="flex flex-col">
                <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Location</span>
                <span className="text-sm text-gray-900 dark:text-zinc-50 font-medium">
                  {siteContent.contact.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div className="bg-gray-900 dark:bg-zinc-100 p-8 rounded-sm self-start">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white dark:text-black mb-4">
              Need Legal Assistance?
            </h4>
            <p className="text-xs text-gray-400 dark:text-gray-600 mb-6 leading-relaxed">
              Contact {siteContent.founder} today for professional consultancy regarding legal and tax matters.
            </p>
            <Link 
              href="#contact" 
              className="inline-block text-xs font-bold uppercase tracking-widest text-white dark:text-black border-b-2 border-white dark:border-black pb-1 hover:opacity-70 transition-opacity"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
          <div>© {currentYear} {siteContent.name}. All Rights Reserved.</div>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="hover:text-gray-900">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-gray-900">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
