"use client";

import { useState } from "react";

import SearchFilters from "@/components/discover/SearchFilters";
import CollegeGrid from "@/components/discover/CollegeGrid";

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedRanking, setSelectedRanking] = useState("All");

  return (
    <div className="min-h-screen p-8 bg-black">
      <SearchFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        selectedRanking={selectedRanking}
        setSelectedRanking={setSelectedRanking}
      />

      <CollegeGrid
        searchQuery={searchQuery}
        selectedLocation={selectedLocation}
        selectedRanking={selectedRanking}
      />
    </div>
  );
}