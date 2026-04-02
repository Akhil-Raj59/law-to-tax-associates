import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services } from "@/data/services";
import { siteContent } from "@/data/siteContent";
import { Container } from "@/components/Container";
import { PrimaryButton } from "@/components/PrimaryButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

import { constructMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);

  if (!service) {
    return constructMetadata({ title: "Service Not Found" });
  }

  return constructMetadata({
    title: `${service.title} in Patna`,
    description: `${service.description} Expert legal and tax advisory services located in Patna by LAW TO TAX ASSOCIATES.`,
    keywords: [service.title, service.category, "Patna Lawyer", "Tax Consultant Patna", "Legal Services Bihar"],
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const whatsappUrl = `https://wa.me/91${siteContent.contact.whatsapp}`;

  return (
    <article className="pt-32 pb-24 min-h-screen bg-white dark:bg-black">
      <Container>
        {/* Breadcrumbs */}
        <nav className="mb-12 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
          <Link href="/" className="hover:text-gray-900 dark:hover:text-zinc-100 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/#services" className="hover:text-gray-900 dark:hover:text-zinc-100 transition-colors">Services</Link>
          <span>/</span>
          <span className="text-gray-900 dark:text-zinc-50">{service.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            <header className="flex flex-col gap-6">
              <span className="inline-block px-4 py-1.5 bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm self-start">
                {service.category} Expertise
              </span>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-zinc-50 leading-tight">
                {service.title}
              </h1>
              <p className="text-xl text-gray-600 dark:text-zinc-400 leading-relaxed">
                {service.description}
              </p>
            </header>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50 mb-6">Key Focus Areas</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.features && service.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 p-6 bg-gray-50 dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-sm">
                    <div className="h-6 w-6 rounded-full bg-gray-900 dark:bg-zinc-100 flex items-center justify-center flex-shrink-0">
                      <svg className="h-3 w-3 text-white dark:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-base font-semibold text-gray-900 dark:text-zinc-100">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 p-10 bg-gray-900 dark:bg-zinc-100 text-white dark:text-black rounded-sm">
              <h3 className="text-2xl font-bold mb-4">Strategic Advisory for {service.title}</h3>
              <p className="text-gray-400 dark:text-black/60 mb-8 leading-relaxed max-w-2xl">
                Navigating {service.title.toLowerCase()} requires precise knowledge and strategic foresight. At {siteContent.name}, we provide the expertise needed to ensure your compliance and protect your interests.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <PrimaryButton as="a" href={`tel:${siteContent.contact.phone}`} variant={siteContent.name === "LAW TO TAX ASSOCIATES" ? "primary" : "outline"} className="bg-white text-black hover:bg-gray-200 dark:bg-black dark:text-white dark:hover:bg-zinc-800">
                  Call Specialist Now
                </PrimaryButton>
                <Link
                  href={whatsappUrl}
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-bold uppercase tracking-widest border-2 border-white/20 hover:border-white transition-colors"
                >
                  WhatsApp Consultation
                </Link>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-8">
            <div className="p-8 border border-gray-100 dark:border-zinc-900 rounded-sm">
              <h3 className="text-lg font-bold text-gray-900 dark:text-zinc-50 mb-6 border-b border-gray-100 dark:border-zinc-900 pb-4">Other Services</h3>
              <ul className="space-y-4">
                {services.filter(s => s.id !== slug).map((s) => (
                  <li key={s.id}>
                    <Link 
                      href={`/services/${s.id}`}
                      className="group flex items-center justify-between text-sm font-semibold text-gray-600 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
                    >
                      <span>{s.title}</span>
                      <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 bg-gray-50 dark:bg-zinc-950 rounded-sm border border-gray-100 dark:border-zinc-900">
              <h3 className="text-lg font-bold text-gray-900 dark:text-zinc-50 mb-4">Consultation Desk</h3>
              <p className="text-sm text-gray-500 dark:text-zinc-500 mb-6 leading-relaxed">
                Reach out today for a confidential discussion regarding your specific requirements in {service.title.toLowerCase()}.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                   <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Office Location</span>
                   <span className="text-sm font-bold text-gray-900 dark:text-zinc-50">{siteContent.contact.address}</span>
                </div>
                <div className="flex flex-col">
                   <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Direct Email</span>
                   <span className="text-sm font-bold text-gray-900 dark:text-zinc-50">{siteContent.contact.email}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
