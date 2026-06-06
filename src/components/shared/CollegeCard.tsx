'use client';

import { Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { College } from '@/types/college';
import Link from "next/link";

export default function CollegeCard({
  college,
}: {
  college: College;
}) {
  const { addToCompare } = useAppStore();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group bg-[#111111] border border-zinc-800/50 rounded-xl overflow-hidden flex flex-col hover:border-zinc-700 transition-colors hover:shadow-xl hover:shadow-black/20"
    >
      {/* Banner */}
      <div className="w-full h-32 bg-zinc-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-white text-base leading-tight group-hover:text-blue-400 transition-colors">
            {college.name}
          </h3>

          <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-md ml-3 whitespace-nowrap">
            #{college.ranking}
          </span>
        </div>

        <p className="text-xs text-zinc-400 mb-4">
          {college.location.city}, {college.location.country}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-3 mb-5">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
              Avg Package
            </span>

            <span className="text-sm font-medium text-zinc-200">
              {college.placements.averagePackage}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
              Fees (Yr)
            </span>

            <span className="text-sm font-medium text-zinc-200">
              ₹{college.courses[0]?.feesPerYear.toLocaleString("en-IN")}  
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-zinc-800/50 flex gap-2">
          <Link
  href={`/discover/${college.id}`}
  className="flex-1 bg-white text-black text-xs font-medium py-2 rounded-lg hover:bg-zinc-200 transition-colors flex items-center justify-center"
>
  View Details
</Link>

          <button
            onClick={() => addToCompare(college)}
            className="flex-1 bg-zinc-800 text-white text-xs font-medium py-2 rounded-lg hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2"
          >
            <Scale className="w-3.5 h-3.5" />
            Compare
          </button>
        </div>
      </div>
    </motion.div>
  );
}