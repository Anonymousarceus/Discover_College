'use client';

import {
  Search,
  SlidersHorizontal,
} from 'lucide-react';

interface Props {
  searchQuery: string;
  setSearchQuery: (value: string) => void;

  selectedLocation: string;
  setSelectedLocation: (value: string) => void;

  selectedRanking: string;
  setSelectedRanking: (value: string) => void;
}

export default function SearchFilters({
  searchQuery,
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  selectedRanking,
  setSelectedRanking,
}: Props) {
  return (
    <div className="w-full bg-zinc-950 border-b border-zinc-900 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row gap-4 items-center justify-between">

        {/* Search Input */}
        <div className="relative w-full md:w-96 flex-shrink-0 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search universities, courses..."
            className="w-full bg-zinc-900 border border-white/5 text-sm text-white rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-zinc-500"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">

          {/* Location Filter */}
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="bg-zinc-900 border border-white/5 text-xs text-zinc-300 rounded-lg px-3 py-2 outline-none hover:bg-zinc-800 transition-colors"
          >
            <option value="All">All Locations</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
            <option value="Pilani">Pilani</option>
          </select>

          {/* Ranking Filter */}
          <select
            value={selectedRanking}
            onChange={(e) => setSelectedRanking(e.target.value)}
            className="bg-zinc-900 border border-white/5 text-xs text-zinc-300 rounded-lg px-3 py-2 outline-none hover:bg-zinc-800 transition-colors"
          >
            <option value="All">All Rankings</option>
            <option value="Top 3">Top 3</option>
            <option value="Top 5">Top 5</option>
            <option value="Top 10">Top 10</option>
          </select>

          <div className="w-px h-6 bg-zinc-800 mx-2 hidden md:block"></div>

          {/* Filter Button */}
          <button className="flex items-center gap-2 whitespace-nowrap bg-blue-600 hover:bg-blue-700 transition-colors rounded-lg px-4 py-2 text-xs font-medium text-white shadow-sm shadow-blue-900/20">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            All Filters
          </button>

        </div>
      </div>
    </div>
  );
}