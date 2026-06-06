export interface RankingEntry {
  rank: number;
  previousRank: number;
  collegeName: string;
  country: string;
  overallScore: number;
  researchScore: number;
  trend: "up" | "down" | "stable";
}

export const GLOBAL_RANKINGS: RankingEntry[] = [
  {
    rank: 1,
    previousRank: 1,
    collegeName: "Stanford University",
    country: "USA",
    overallScore: 98.5,
    researchScore: 99.1,
    trend: "stable"
  },
  {
    rank: 2,
    previousRank: 3,
    collegeName: "Massachusetts Institute of Technology (MIT)",
    country: "USA",
    overallScore: 97.9,
    researchScore: 98.5,
    trend: "up"
  },
  {
    rank: 3,
    previousRank: 2,
    collegeName: "Harvard University",
    country: "USA",
    overallScore: 97.2,
    researchScore: 98.0,
    trend: "down"
  },
  {
    rank: 8,
    previousRank: 11,
    collegeName: "National University of Singapore (NUS)",
    country: "Singapore",
    overallScore: 92.4,
    researchScore: 94.1,
    trend: "up"
  },
  {
    rank: 118,
    previousRank: 149,
    collegeName: "Indian Institute of Technology (IIT) Bombay",
    country: "India",
    overallScore: 68.2,
    researchScore: 71.4,
    trend: "up"
  }
];