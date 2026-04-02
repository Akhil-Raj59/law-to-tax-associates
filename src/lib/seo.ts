import { Metadata } from "next";
import { siteContent } from "@/data/siteContent";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
}

export function constructMetadata({
  title,
  description = siteContent.tagline,
  keywords = [
    "Lawyer in Patna",
    "Tax Consultant Patna",
    "Advocate Pritesh Kumar",
    "Income Tax Filing Patna",
    "GST Registration Patna",
    "Legal Services Bihar",
    "Top Rated Lawyer Patna",
    "Tax Advisory Bihar",
    "Pritesh Kumar Advocate",
    "Civil Lawyer Patna",
    "Criminal Lawyer Patna",
    "GST Consultant Bihar",
  ],
  ogImage = "/professional_lawyer_hero.png",
  noIndex = false,
}: SEOProps = {}): Metadata {
  const fullTitle = title 
    ? `${title} | ${siteContent.name}` 
    : `${siteContent.name} | Expert Legal & Tax Advisory in ${siteContent.contact.location}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(", "),
    openGraph: {
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
        },
      ],
      type: "website",
      siteName: siteContent.name,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    metadataBase: new URL("https://lawtotax.com"), // Placeholder URL
    alternates: {
      canonical: "/",
    },
    authors: [{ name: siteContent.founder }],
    category: "Legal & Tax Services",
  };
}
