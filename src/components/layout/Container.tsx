import { cn } from "@/lib/utils";
import React from "react";

interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /** Allows semantic HTML tags (e.g., 'section', 'main') while keeping the styles */
  as?: React.ElementType;
  className?: string;
}

export default function Container({
  children,
  as: Component = "div",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "w-full max-w-7xl mx-auto px-6 lg:px-10", 
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}