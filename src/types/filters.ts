export type SortOption = 
  | 'ranking_asc' 
  | 'ranking_desc' 
  | 'fees_asc' 
  | 'fees_desc' 
  | 'rating_desc'
  | 'relevance';

// The state of the user's active filters
export interface FilterState {
  searchQuery: string;
  locations: string[]; // Array for multi-select (e.g., ["CA", "MA"])
  courseLevels: string[]; 
  maxFees: number | null;
  minRating: number | null;
  collegeType: ('Public' | 'Private' | 'Government')[];
  sortBy: SortOption;
}

// Used to render the UI checkboxes/dropdowns dynamically
export interface FilterOption {
  id: string;
  label: string;
  count?: number; // E.g., "California (42)"
}

export interface FilterCategory {
  id: keyof FilterState;
  title: string;
  type: 'checkbox' | 'radio' | 'range';
  options?: FilterOption[];
}