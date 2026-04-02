"use client";

import React from "react";
import { siteContent } from "@/data/siteContent";

export const WhatsAppFloating: React.FC = () => {
  const whatsappUrl = `https://wa.me/91${siteContent.contact.whatsapp}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 group"
      aria-label="Contact us on WhatsApp"
    >
      {/* Tooltip */}
      <span className="absolute right-full mr-4 px-4 py-2 bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 text-sm font-bold uppercase tracking-widest whitespace-nowrap rounded-sm shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none border border-gray-100 dark:border-zinc-800">
        Discuss Your Case
      </span>

      {/* WhatsApp Icon */}
      <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412 0 6.556-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.171c1.589.945 3.554 1.443 5.548 1.444 5.756 0 10.438-4.682 10.44-10.44.001-2.79-1.085-5.412-3.056-7.382s-4.592-3.058-7.382-3.058c-5.758 0-10.44 4.681-10.44 10.44-.001 1.954.512 3.86 1.482 5.515l-1.011 3.692 3.819-1.011zM17.472 14.382c-.301-.15-.1.78-.1c.301-.15-1.767-.885-3.054-2.059-.446-.406-.74-.844-.827-1.1s-.01-.393.07-.492c.08-.099.301-.351.452-.527.15-.176.201-.301.301-.502.1-.201.05-.376-.025-.526-.075-.151-.676-1.631-.926-2.235-.244-.589-.493-.51-.676-.519-.176-.01-.376-.01-.577-.01-.201 0-.527.075-.802.376-.276.301-1.052 1.028-1.052 2.508s1.077 2.91 1.227 3.111c.15.201 2.12 3.237 5.136 4.537.717.309 1.277.494 1.714.633.721.23 1.378.197 1.897.12.579-.085 1.767-.721 2.018-1.415.251-.693.251-1.289.176-1.414-.076-.125-.276-.201-.577-.352z"/>
      </svg>
      
      {/* Subtle Ping Animation */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 group-hover:animate-ping pointer-events-none" />
    </a>
  );
};
