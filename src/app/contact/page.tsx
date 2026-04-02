import { Metadata } from "next";
import { Container } from "@/components/Container";
import { ContactForm } from "@/components/ContactForm";
import { siteContent } from "@/data/siteContent";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us",
  description: `Get in touch with LAW TO TAX ASSOCIATES for expert legal and tax advisory in Patna. Call ${siteContent.contact.phone} or visit our office.`,
});

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/91${siteContent.contact.whatsapp}`;

  return (
    <div className="pt-32 pb-24 bg-white dark:bg-black min-h-screen">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Info Header */}
          <div className="lg:col-span-4 flex flex-col gap-12">
            <header className="flex flex-col gap-6">
              <span className="inline-block px-4 py-1.5 bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 text-[10px] font-bold uppercase tracking-[0.3em] rounded-sm self-start">
                Get In Touch
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-zinc-50 leading-tight">
                Let's Discuss Your <span className="text-gray-400">Legal Strategy.</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-zinc-400 leading-relaxed">
                Connect with our specialists for a confidential consultation regarding your legal or tax requirements.
              </p>
            </header>

            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Principal Office</span>
                <p className="text-lg font-bold text-gray-900 dark:text-zinc-100 leading-snug">
                  {siteContent.contact.address}<br />
                  Patna, Bihar
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <a href={`tel:${siteContent.contact.phone}`} className="group flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full border border-gray-100 dark:border-zinc-900 flex items-center justify-center group-hover:bg-gray-900 dark:group-hover:bg-zinc-100 transition-colors duration-300">
                    <svg className="w-5 h-5 group-hover:text-white dark:group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Call Direct</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-zinc-50">{siteContent.contact.phone}</span>
                  </div>
                </a>

                <a href={`mailto:${siteContent.contact.email}`} className="group flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full border border-gray-100 dark:border-zinc-900 flex items-center justify-center group-hover:bg-gray-900 dark:group-hover:bg-zinc-100 transition-colors duration-300">
                    <svg className="w-5 h-5 group-hover:text-white dark:group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Us</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-zinc-50">{siteContent.contact.email}</span>
                  </div>
                </a>

                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full border border-gray-100 dark:border-zinc-900 flex items-center justify-center group-hover:bg-green-600 transition-colors duration-300">
                    <svg className="w-5 h-5 group-hover:text-white fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412 0 6.556-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.171c1.589.945 3.554 1.443 5.548 1.444 5.756 0 10.438-4.682 10.44-10.44.001-2.79-1.085-5.412-3.056-7.382s-4.592-3.058-7.382-3.058c-5.758 0-10.44 4.681-10.44 10.44-.001 1.954.512 3.86 1.482 5.515l-1.011 3.692 3.819-1.011zM17.472 14.382c-.301-.15-.1.78-.1c.301-.15-1.767-.885-3.054-2.059-.446-.406-.74-.844-.827-1.1s-.01-.393.07-.492c.08-.099.301-.351.452-.527.15-.176.201-.301.301-.502.1-.201.05-.376-.025-.526-.075-.151-.676-1.631-.926-2.235-.244-.589-.493-.51-.676-.519-.176-.01-.376-.01-.577-.01-.201 0-.527.075-.802.376-.276.301-1.052 1.028-1.052 2.508s1.077 2.91 1.227 3.111c.15.201 2.12 3.237 5.136 4.537.717.309 1.277.494 1.714.633.721.23 1.378.197 1.897.12.579-.085 1.767-.721 2.018-1.415.251-.693.251-1.289.176-1.414-.076-.125-.276-.201-.577-.352z"/>
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">WhatsApp</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-zinc-50">Quick Chat</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="lg:col-span-8">
            <div className="p-8 md:p-12 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 shadow-2xl shadow-gray-200 dark:shadow-none rounded-sm">
                <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
