"use client";

import React from "react";
import Image from "next/image";
import { X, MapPin } from "lucide-react";
import Container from "@/components/layout/Container";
import EmptyState from "@/components/shared/EmptyState";
import { useAppStore } from "@/lib/store";
import { College } from "@/types/college";

// Data-Driven UI Configuration (Senior Level Pattern)
const COMPARISON_FIELDS = [
  { label: "Global Ranking", getValue: (c: College) => `#${c.ranking}` },
  { label: "Student Rating", getValue: (c: College) => `${c.rating} / 5.0` },
  { label: "Tuition Fees (Yr)", getValue: (c: College) => `$${c.courses[0]?.feesPerYear.toLocaleString() || 'N/A'}` },
  { label: "Average Package", getValue: (c: College) => c.placements.averagePackage },
  { label: "Highest Package", getValue: (c: College) => c.placements.highestPackage },
  { label: "Placement Rate", getValue: (c: College) => `${c.placements.placementRate}%` },
  { label: "Top Recruiters", getValue: (c: College) => c.placements.topRecruiters.slice(0, 3).join(", ") },
  { label: "Established", getValue: (c: College) => c.established.toString() },
];

export default function CompareTable() {
  const { compareList, removeFromCompare } = useAppStore();

  if (compareList.length === 0) {
    return (
      <Container className="py-20">
        <EmptyState
          icon={MapPin}
          title="Nothing to compare yet"
          description="Go to the Discover page to select up to 3 universities you want to compare side-by-side."
        />
      </Container>
    );
  }

  return (
    <Container className="py-12">
      {/* 
        SaaS standard: Tables must have overflow-x-auto to prevent 
        breaking the layout on mobile/tablet devices.
      */}
      <div className="w-full overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm scrollbar-hide">
        <table className="w-full text-left border-collapse min-w-[800px]">
          
          {/* Table Header: Sticky to maintain context while scrolling */}
          <thead className="bg-zinc-50 border-b border-zinc-200">
            <tr>
              {/* Empty top-left cell for row labels */}
              <th className="w-48 p-6 align-top"></th>
              
              {compareList.map((college) => (
                <th key={college.id} className="w-72 p-6 align-top relative border-l border-zinc-200/60">
                  <button
                    onClick={() => removeFromCompare(college.id)}
                    className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    aria-label="Remove college"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  
                  <div className="flex flex-col gap-3 mt-4">
                    <div className="w-12 h-12 rounded-lg bg-white border border-zinc-200 flex items-center justify-center p-2 shadow-sm overflow-hidden relative">
                      <img
  src={college.logo}
  alt={`${college.name} logo`}
  width={50}
  height={50}
  className="object-contain p-1 w-full h-full"
/>
                    </div>
                    <div>
                      <h3 className="font-semibold text-zinc-900 text-lg leading-tight mb-1">
                        {college.name}
                      </h3>
                      <p className="text-sm text-zinc-500 font-medium flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {college.location.city}, {college.location.country}
                      </p>
                    </div>
                  </div>
                </th>
              ))}
              
              {/* Fill remaining space if less than 3 colleges are selected */}
              {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                <th key={`empty-col-${i}`} className="w-72 p-6 border-l border-zinc-200/60 bg-zinc-50/50">
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-zinc-200 rounded-xl bg-zinc-50/50">
                    <p className="text-sm font-medium text-zinc-400">Add another college</p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Table Body: Iterates through the Configuration Array */}
          <tbody className="divide-y divide-zinc-200">
            {COMPARISON_FIELDS.map((field, index) => (
              <tr key={index} className="hover:bg-zinc-50/50 transition-colors">
                <td className="p-6 text-sm font-medium text-zinc-500 bg-zinc-50/30">
                  {field.label}
                </td>
                
                {compareList.map((college) => (
                  <td key={`${college.id}-${field.label}`} className="p-6 border-l border-zinc-200/60">
                    <span className="text-zinc-900 font-medium">
                      {field.getValue(college)}
                    </span>
                  </td>
                ))}

                {/* Empty cells for visual balance */}
                {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                  <td key={`empty-cell-${index}-${i}`} className="p-6 border-l border-zinc-200/60 bg-zinc-50/30"></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Container>
  );
}