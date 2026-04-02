"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Container } from "./Container";
import { siteContent } from "@/data/siteContent";
import { cn } from "@/lib/utils";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Knowledge", href: "#knowledge" },
  ];

  const whatsappUrl = `https://wa.me/91${siteContent.contact.whatsapp}`;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled 
          ? "bg-white/95 dark:bg-black/95 backdrop-blur-md py-3 shadow-md border-b border-gray-200 dark:border-zinc-800" 
          : "bg-white dark:bg-black py-6 border-b border-transparent"
      )}
    >
      <Container className="flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="group flex flex-col">
          <span className="text-xl md:text-2xl font-bold tracking-tighter text-gray-900 dark:text-zinc-50 leading-tight">
            {siteContent.name}
          </span>
          <div className="flex items-center gap-2">
            <div className="h-[1px] w-4 bg-gray-400 group-hover:w-8 transition-all duration-300" />
            <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold">
              {siteContent.designation}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="relative text-sm font-semibold text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-gray-900 dark:after:bg-zinc-100 after:transition-all hover:after:w-full"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 border-l border-gray-200 dark:border-zinc-800 pl-8">
            {/* WhatsApp CTA */}
            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors"
              title="Chat on WhatsApp"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412 0 6.556-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.171c1.589.945 3.554 1.443 5.548 1.444 5.756 0 10.438-4.682 10.44-10.44.001-2.79-1.085-5.412-3.056-7.382s-4.592-3.058-7.382-3.058c-5.758 0-10.44 4.681-10.44 10.44-.001 1.954.512 3.86 1.482 5.515l-1.011 3.692 3.819-1.011zM17.472 14.382c-.301-.15-.1.78-.1c.301-.15-1.767-.885-3.054-2.059-.446-.406-.74-.844-.827-1.1s-.01-.393.07-.492c.08-.099.301-.351.452-.527.15-.176.201-.301.301-.502.1-.201.05-.376-.025-.526-.075-.151-.676-1.631-.926-2.235-.244-.589-.493-.51-.676-.519-.176-.01-.376-.01-.577-.01-.201 0-.527.075-.802.376-.276.301-1.052 1.028-1.052 2.508s1.077 2.91 1.227 3.111c.15.201 2.12 3.237 5.136 4.537.717.309 1.277.494 1.714.633.721.23 1.378.197 1.897.12.579-.085 1.767-.721 2.018-1.415.251-.693.251-1.289.176-1.414-.076-.125-.276-.201-.577-.352z"/>
              </svg>
              <span className="hidden xl:inline text-xs font-bold uppercase tracking-widest">WhatsApp</span>
            </Link>

            {/* Call Action */}
            <Link
              href={`tel:${siteContent.contact.phone}`}
              className="bg-gray-900 text-white px-6 py-2.5 rounded-sm text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-all hover:shadow-lg dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200"
            >
              Contact Specialist
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-gray-900 dark:text-zinc-50 outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close Menu" : "Open Menu"}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </Container>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-white dark:bg-black z-40 flex flex-col p-6 animate-in slide-in-from-right duration-300">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl font-bold tracking-tight text-gray-900 dark:text-zinc-50 border-b border-gray-100 dark:border-zinc-900 pb-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="mt-auto flex flex-col gap-4">
            <Link
              href={whatsappUrl}
              className="flex items-center justify-center gap-3 bg-green-600 text-white py-4 rounded-sm font-bold uppercase tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Chat on WhatsApp
            </Link>
            <Link
              href={`tel:${siteContent.contact.phone}`}
              className="bg-gray-900 dark:bg-zinc-100 dark:text-black text-white text-center py-4 rounded-sm font-bold uppercase tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Call Specialist
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
