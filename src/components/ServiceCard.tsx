import Link from "next/link";
import { ServiceItem } from "@/types/content";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <Link 
      href={`/services/${service.id}`}
      className={cn(
        "group relative bg-white dark:bg-zinc-950 p-8 border border-gray-100 dark:border-zinc-900 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2",
        "animate-in fade-in slide-in-from-bottom-8 duration-700 block"
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Hover Background Accent */}
      <div className="absolute top-0 left-0 w-1 h-0 bg-gray-900 dark:bg-zinc-100 transition-all duration-500 group-hover:h-full" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="bg-gray-50 dark:bg-zinc-900 p-3 rounded-sm group-hover:bg-gray-900 dark:group-hover:bg-zinc-100 transition-colors duration-500">
             <span className="text-gray-900 dark:text-zinc-50 group-hover:text-white dark:group-hover:text-black font-bold text-xs uppercase tracking-widest">
              {service.category}
            </span>
          </div>
          <span className="text-4xl font-black text-gray-100 dark:text-zinc-900 group-hover:text-gray-200 dark:group-hover:text-zinc-800 transition-colors duration-500 select-none">
            0{index + 1}
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-50 mb-4 group-hover:translate-x-1 transition-transform duration-500">
          {service.title}
        </h3>
        
        <p className="text-sm text-gray-600 dark:text-zinc-400 mb-8 leading-relaxed line-clamp-3">
          {service.description}
        </p>

        {service.features && (
          <ul className="space-y-3">
            {service.features.slice(0, 3).map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-xs font-medium text-gray-500 dark:text-zinc-500">
                <div className="h-1 w-1 bg-gray-300 dark:bg-zinc-700 rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-50 dark:border-zinc-900 transition-colors duration-500 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-zinc-50 opacity-0 group-hover:opacity-100 transition-all duration-500">
          View Details
        </span>
        <svg 
          className="w-5 h-5 text-gray-300 group-hover:text-gray-900 dark:group-hover:text-zinc-100 transition-all duration-500 transform group-hover:translate-x-1" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </Link>
  );
};
