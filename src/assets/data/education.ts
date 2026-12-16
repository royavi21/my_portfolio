/**
 * Education data — update your semester results manually here.
 *
 * ✏️  BSc semester results live in `bscProgram.semesters` below.
 *     - 8 semesters total for the BSc programme.
 *     - Add one line per completed semester, e.g. { semester: 4, gpa: 3.85 }.
 *     - `credits` is optional. If every completed semester has credits,
 *       CGPA is credit-weighted; otherwise it is the simple average.
 *     - Unlisted semesters are shown as empty ("—") in the portfolio.
 */

export interface SemesterResult {
  semester: number;
  gpa: number; // out of 4.00
  credits?: number;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  grade: string;
  year: string;
  status: "current" | "done";
}

export const bscProgram = {
  degree: "BSc in Computer Science & Engineering",
  institution: "Northern University of Business and Technology",
  location: "Khulna",
  year: "Ongoing",
  totalSemesters: 8,
  semesters: [
    { semester: 1, gpa: 4.0 },
    { semester: 2, gpa: 4.0 },
    { semester: 3, gpa: 3.98 },
  ] as SemesterResult[],
};

export const otherEducation: EducationEntry[] = [
  {
    degree: "Diploma in Computer Science & Engineering",
    institution: "Faridpur Polytechnic Institute",
    location: "Faridpur",
    grade: "3.96 / 4.0",
    year: "2024",
    status: "done",
  },
  {
    degree: "Secondary School Certificate (10th)",
    institution: "Khan Saheb S. Mosarorof H. School and College",
    location: "Tungipara",
    grade: "4.72 / 5.0",
    year: "2020",
    status: "done",
  },
];
