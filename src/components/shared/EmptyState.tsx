"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode; // Usually a Button component
  className?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex flex-col items-center justify-center p-12 text-center border border-dashed border-zinc-200 rounded-2xl bg-zinc-50/50",
        className
      )}
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-500 mb-5">
        <Icon className="w-6 h-6" strokeWidth={1.5} />
      </div>
      
      <h3 className="text-lg font-medium text-zinc-900 mb-2">{title}</h3>
      
      <p className="text-sm text-zinc-500 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      
      {action && <div>{action}</div>}
    </motion.div>
  );
}