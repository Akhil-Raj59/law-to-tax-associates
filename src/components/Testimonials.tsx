import React from "react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 dark:bg-zinc-950">
      <Container>
        <SectionTitle 
          title="Client Success Stories"
          subtitle="Discover why small businesses and individuals trust LAW TO TAX ASSOCIATES for their most critical legal and tax matters."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className={cn(
                "group bg-white dark:bg-black p-10 border border-gray-100 dark:border-zinc-900 relative shadow-sm hover:shadow-xl transition-all duration-300",
                "animate-in fade-in slide-in-from-bottom-8 duration-700"
              )}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-gray-100 dark:text-zinc-900 group-hover:text-gray-200 dark:group-hover:text-zinc-800 transition-colors">
                <svg className="w-12 h-12 fill-current" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017C9.12157 16 10.017 16.8954 10.017 18V21C10.017 22.1046 9.12157 23 8.017 23H5.017C3.91243 23 3.017 22.1046 3.017 21ZM14.017 21C14.017 15.4772 18.4942 11 24.017 11V13C19.5987 13 16.017 16.5817 16.017 21M3.017 21C3.017 15.4772 7.49416 11 13.017 11V13C8.59873 13 5.017 16.5817 5.017 21" />
                </svg>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-8">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-gray-900 dark:text-zinc-100 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="relative italic text-gray-600 dark:text-zinc-400 mb-8 leading-relaxed">
                "{testimonial.content}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-50 dark:border-zinc-900 mt-auto">
                <div className="h-10 w-10 flex-shrink-0 bg-gray-900 dark:bg-zinc-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-white dark:text-black">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h5 className="text-sm font-bold text-gray-900 dark:text-zinc-50">
                    {testimonial.name}
                  </h5>
                  {testimonial.role && (
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                      {testimonial.role}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
