"use client";

import CollegeCard from "@/components/shared/CollegeCard";
import { colleges } from "@/data/colleges";

interface Props {
  searchQuery: string;
  selectedLocation: string;
  selectedRanking: string;
}

export default function CollegeGrid({
  searchQuery,
  selectedLocation,
  selectedRanking,
}: Props) {

  const filteredColleges = colleges.filter((college) => {
    const query = searchQuery.toLowerCase();

    // Search Matching
    const matchesSearch =
      college.name.toLowerCase().includes(query) ||
      college.location.city.toLowerCase().includes(query) ||
      college.location.country.toLowerCase().includes(query) ||
      college.courses[0]?.name.toLowerCase().includes(query);

    // Location Matching
    const matchesLocation =
      selectedLocation === "All" ||
      college.location.city === selectedLocation;

    // Ranking Matching
    const matchesRanking =
      selectedRanking === "All" ||
      (selectedRanking === "Top 3" && college.ranking <= 3) ||
      (selectedRanking === "Top 5" && college.ranking <= 5) ||
      (selectedRanking === "Top 10" && college.ranking <= 10);

    return (
      matchesSearch &&
      matchesLocation &&
      matchesRanking
    );
  });

  // Empty State
  if (filteredColleges.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-zinc-400 text-lg">
          No colleges found.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {filteredColleges.map((college) => (
        <CollegeCard
          key={college.id}
          college={college}
        />
      ))}
    </div>
  );
}