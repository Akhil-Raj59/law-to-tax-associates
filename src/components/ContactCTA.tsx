import React from "react";
import Link from "next/link";
import { Container } from "./Container";
import { PrimaryButton } from "./PrimaryButton";
import { siteContent } from "@/data/siteContent";

export const ContactCTA: React.FC = () => {
  const whatsappUrl = `https://wa.me/91${siteContent.contact.whatsapp}`;

  return (
    <section id="contact" className="py-24 bg-white dark:bg-black relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gray-50 dark:bg-zinc-900/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gray-50 dark:bg-zinc-900/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <Container className="relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500">
              Secure Your Future
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-zinc-50">
              Ready to Resolve Your <br />
              <span className="text-gray-400">Legal & Tax Challenges?</span>
            </h2>
          </div>

          <p className="text-lg md:text-xl text-gray-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Get personalized advisory services from {siteContent.founder}. Whether it's a complex tax audit or a critical legal dispute, we are here to provide expert counsel.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <PrimaryButton 
              as="a" 
              href={`tel:${siteContent.contact.phone}`}
              size="lg"
              className="w-full sm:w-auto shadow-2xl shadow-gray-200 dark:shadow-none"
            >
              Consult with Principal
            </PrimaryButton>
            
            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-lg font-bold text-gray-900 dark:text-zinc-100 hover:opacity-70 transition-all"
            >
              <div className="p-3 bg-green-50 dark:bg-zinc-900 rounded-full group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-green-600 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412 0 6.556-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.171c1.589.945 3.554 1.443 5.548 1.444 5.756 0 10.438-4.682 10.44-10.44.001-2.79-1.085-5.412-3.056-7.382s-4.592-3.058-7.382-3.058c-5.758 0-10.44 4.681-10.44 10.44-.001 1.954.512 3.86 1.482 5.515l-1.011 3.692 3.819-1.011zM17.472 14.382c-.301-.15-.1.78-.1c.301-.15-1.767-.885-3.054-2.059-.446-.406-.74-.844-.827-1.1s-.01-.393.07-.492c.08-.099.301-.351.452-.527.15-.176.201-.301.301-.502.1-.201.05-.376-.025-.526-.075-.151-.676-1.631-.926-2.235-.244-.589-.493-.51-.676-.519-.176-.01-.376-.01-.577-.01-.201 0-.527.075-.802.376-.276.301-1.052 1.028-1.052 2.508s1.077 2.91 1.227 3.111c.15.201 2.12 3.237 5.136 4.537.717.309 1.277.494 1.714.633.721.23 1.378.197 1.897.12.579-.085 1.767-.721 2.018-1.415.251-.693.251-1.289.176-1.414-.076-.125-.276-.201-.577-.352z"/>
                </svg>
              </div>
              <span>Chat on WhatsApp</span>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 p-8 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-sm">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Office Address</span>
              <span className="text-sm font-bold text-gray-900 dark:text-zinc-50">{siteContent.contact.address}</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Inquiry Email</span>
              <span className="text-sm font-bold text-gray-900 dark:text-zinc-50">{siteContent.contact.email}</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Direct Call</span>
              <span className="text-sm font-bold text-gray-900 dark:text-zinc-50">{siteContent.contact.phone}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
