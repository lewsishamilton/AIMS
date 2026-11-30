export type DepartmentCategory = "Pre-Clinical" | "Para-Clinical" | "Clinical";

export type HierarchyTier =
  | "Head of Department & Professors"
  | "Associate Professors"
  | "Assistant Professors"
  | "Senior Residents"
  | "Tutors & Academic Staff";

export type HierarchyRank = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface FacultyMember {
  id: string;
  serialNumber?: number;
  rawName: string;
  name: string;
  regCode?: string;
  rawDesignation: string;
  designation: string;
  roleBadge: string;
  rank: HierarchyRank;
  tier: HierarchyTier;
  rawDepartment?: string;
  departmentId: string;
  departmentName: string;
  category: DepartmentCategory;
  photoUrl?: string;
  profileUrl?: string;
  linkedinUrl?: string;
  qualifications?: string;
}

export interface ContentBlock {
  title?: string;
  subtitle?: string;
  content?: string | string[];
  bullets?: string[];
  badges?: string[];
  /** "half" tiles sit two per row, "third" tiles three per row (e.g. the MBBS phases). */
  layout?: "full" | "half" | "third";
  /** Larger heading and larger, black body text for a lead section. */
  largeText?: boolean;
}

export interface DepartmentDetails {
  sections: ContentBlock[];
}

export interface Department {
  id: string;
  name: string;
  category: DepartmentCategory;
  description: string;
  bgImage: string;
  gradient: string;
  facultyCount: number;
  details?: DepartmentDetails;
}

export interface HierarchyTierMeta {
  tier: HierarchyTier;
  description: string;
}

export interface DepartmentHierarchyGroup {
  tier: HierarchyTier;
  members: FacultyMember[];
  tierMeta: HierarchyTierMeta;
}
