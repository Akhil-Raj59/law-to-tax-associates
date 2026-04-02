import React from "react";
import { cn } from "@/lib/utils";

interface PrimaryButtonProps<T extends React.ElementType = "button"> {
  as?: T;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

export const PrimaryButton = <T extends React.ElementType = "button">({
  as,
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: PrimaryButtonProps<T> & React.ComponentPropsWithoutRef<T>) => {
  const Component = as || "button";
  
  const variants = {
    primary: "bg-gray-900 text-white hover:bg-gray-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700",
    outline: "border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white dark:border-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-black",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base font-medium",
    lg: "px-8 py-4 text-lg font-semibold",
  };

  return (
    <Component
      className={cn(
        "inline-flex items-center justify-center rounded-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};
