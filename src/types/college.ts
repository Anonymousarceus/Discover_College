export interface Course {
  name: string;
  feesPerYear: number;
}

export interface PlacementData {
  averagePackage: string;
  highestPackage: string;
  placementRate: number;
  topRecruiters: string[];
}

export interface CollegeLocation {
  city: string;
  country: string;
}

export interface College {
  id: string;
  name: string;
  logo: string;

  ranking: number;
  rating: number;

  established: number;

  location: CollegeLocation;

  courses: Course[];

  placements: PlacementData;
}