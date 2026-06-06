import * as collegesData from "./colleges";

const MOCK_COLLEGES =
  (collegesData as { MOCK_COLLEGES?: typeof collegesData[keyof typeof collegesData] }).MOCK_COLLEGES ??
  (collegesData as { COLLEGES?: typeof collegesData[keyof typeof collegesData] }).COLLEGES ??
  (collegesData as { default?: typeof collegesData[keyof typeof collegesData] }).default ??
  [];

// 1. Dynamic filter for the main featured section
export const FEATURED_COLLEGES = MOCK_COLLEGES.filter(
  (college) => "isFeatured" in college && Boolean((college as { isFeatured?: boolean }).isFeatured)
);

// 2. Specific curated lists for horizontal scroll sections on the homepage
export const TOP_ENGINEERING_COLLEGES = [
  MOCK_COLLEGES.find((c) => c.id === "col_2"), // MIT
  MOCK_COLLEGES.find((c) => c.id === "col_1"), // Stanford
  MOCK_COLLEGES.find((c) => c.id === "col_3"), // IIT Bombay
].filter(Boolean); 

// 3. Shaped data for a specific "High ROI" UI Widget (Transform Data style)
export const HIGH_ROI_WIDGET_DATA = [
  {
    id: "roi_1",
    collegeId: "col_3",
    name: "IIT Bombay",
    avgFees: "$3,500/yr",
    avgPackage: "$30,000/yr",
    roiMultiplier: "8.5x",
    trend: "up"
  },
  {
    id: "roi_2",
    collegeId: "col_4",
    name: "NUS",
    avgFees: "$28,000/yr",
    avgPackage: "$65,000/yr",
    roiMultiplier: "2.3x",
    trend: "stable"
  }
];