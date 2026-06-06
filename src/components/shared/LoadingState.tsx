import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  text?: string;
  fullHeight?: boolean; // Set to true when replacing a whole page view
  className?: string;
}

export default function LoadingState({
  text = "Loading data...",
  fullHeight = false,
  className,
}: LoadingStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center w-full space-y-4",
        fullHeight ? "min-h-[60vh]" : "py-12",
        className
      )}
    >
      {/* 
        Using a soft blue accent for the spinner. 
        The animate-spin class handles the smooth rotation. 
      */}
      <Loader2 className="w-8 h-8 text-blue-600 animate-spin" strokeWidth={1.5} />
      
      {text && (
        <p className="text-sm font-medium text-zinc-500 animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}