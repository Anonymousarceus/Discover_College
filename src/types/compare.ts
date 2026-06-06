import React from "react";
import { College } from './college';

// Defines the maximum number of colleges a user can compare at once (UI constraint)
export const MAX_COMPARE_COLLEGES = 3;

// Used in your Zustand store
export interface CompareState {
  compareList: College[];
  addToCompare: (college: College) => void;
  removeFromCompare: (collegeId: string) => void;
  clearCompare: () => void;
}

// Maps a specific UI row to a data accessor function
export interface ComparisonField {
  id: string;
  label: string;
  // A function that takes a college and returns the string/number/node to render in the table cell
  getValue: (college: College) => string | number | React.ReactNode; 
}

export interface ComparisonCategory {
  title: string; // e.g., "Overview", "Fees & Outcomes", "Campus"
  fields: ComparisonField[];
}