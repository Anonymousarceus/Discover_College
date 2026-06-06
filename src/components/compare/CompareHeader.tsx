"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trash2, Plus } from "lucide-react";
import Container from "@/components/layout/Container";
import { useAppStore } from "@/lib/store"; // Adjust path based on your setup

export default function CompareHeader() {
  const router = useRouter();
  const compareList = useAppStore((state) => state.compareList);

const clearCompare = useAppStore(
  (state) => state.clearCompare
);

  return (
    <div className="bg-white border-b border-zinc-200 sticky top-0 z-50">
      <Container className="py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Left: Back Button & Title */}
          <div className="flex items-start gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 -ml-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors mt-1"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="hero-title text-3xl font-medium text-zinc-900 mb-1">
                Compare Universities
              </h1>
              <p className="text-sm text-zinc-500 font-medium">
                {compareList.length} of 3 universities selected
              </p>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            {compareList.length > 0 && (
              <button
                onClick={clearCompare}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            )}
            
            <button 
              onClick={() => router.push('/discover')}
              disabled={compareList.length >= 3}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed rounded-lg shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add College
            </button>
          </div>
          
        </div>
      </Container>
    </div>
  );
}