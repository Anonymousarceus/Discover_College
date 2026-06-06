import { cn } from "@/lib/utils";
import React from "react";

interface SectionHeaderProps {
  title: React.ReactNode; // ReactNode allows passing styled spans like <span className="italic">
  subtitle?: string;
  badge?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  badge,
  align = "left",
  className,
}: SectionHeaderProps) {
  // Map alignment prop to Tailwind classes dynamically
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center mx-auto items-center",
    right: "text-right ml-auto items-end",
  };

  return (
    <div 
      className={cn(
        "flex flex-col mb-12 max-w-3xl", 
        alignmentClasses[align], 
        className
      )}
    >
      {badge && (
        <span className="text-xs font-semibold tracking-widest uppercase text-blue-600 bg-blue-600/10 px-3 py-1 rounded-full mb-4 w-fit">
          {badge}
        </span>
      )}
      
      <h2 className="hero-title text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-4 text-inherit">
        {title}
      </h2>
      
      {subtitle && (
        <p className="text-zinc-600 text-lg md:text-xl font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}