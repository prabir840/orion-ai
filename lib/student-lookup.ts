// student-lookup.ts
// Utility functions for student lookup from students-lookup.json

import studentsData from "@/students-lookup.json";

export interface Student {
  roll: string;
  name: string;
  stream: string;
  registrationSuffix: string;
  currentSemester: string;
}

/**
 * Extract the last 7 digits from a roll number
 * Example: "002-BCS-2023-252" -> "2023-252" (7 characters)
 */
export function extractLast7Digits(roll: string): string {
  // Remove all non-digit and non-hyphen characters, then get last 7 chars
  const cleaned = roll.replace(/[^0-9-]/g, "");
  return cleaned.slice(-7);
}

/**
 * Normalize roll number input to handle various formats
 * Supports: "DCS-252", "BCS-252", "002-BCS-2023-252", "2023-252", etc.
 */
export function normalizeRollNumber(input: string): string {
  // Remove spaces and convert to uppercase
  const cleaned = input.trim().toUpperCase();
  
  // If it's already in full format, return as is
  if (cleaned.match(/^\d{3}-[A-Z]{3}-\d{4}-\d{3}$/)) {
    return cleaned;
  }
  
  // Handle formats like "DCS-252", "BCS-252"
  const shortMatch = cleaned.match(/^([A-Z]{3})-(\d{1,3})$/);
  if (shortMatch) {
    const [, prefix, num] = shortMatch;
    // Convert DCS to BCS for BTech CSE (assuming DCS might be used for BTech CSE)
    const normalizedPrefix = prefix === "DCS" ? "BCS" : prefix;
    // Pad number to 3 digits
    const paddedNum = num.padStart(3, "0");
    // Assume 2023 batch for now (you can adjust this logic)
    return `002-${normalizedPrefix}-2023-${paddedNum}`;
  }
  
  // Handle formats like "2023-252"
  const yearMatch = cleaned.match(/^(\d{4})-(\d{1,3})$/);
  if (yearMatch) {
    const [, year, num] = yearMatch;
    const paddedNum = num.padStart(3, "0");
    // Try to find matching roll number
    return cleaned; // Return as partial match
  }
  
  return cleaned;
}

/**
 * Find student by roll number (supports various formats)
 */
export function findStudentByRoll(rollInput: string): Student | null {
  const normalized = normalizeRollNumber(rollInput);
  const students = studentsData.students as Student[];
  
  // Try exact match first
  let student = students.find(s => s.roll === normalized);
  
  // If not found, try partial match (e.g., "BCS-252" matches "002-BCS-2023-252")
  if (!student) {
    const shortMatch = rollInput.trim().toUpperCase().match(/^([A-Z]{3})-?(\d{1,3})$/);
    if (shortMatch) {
      const [, prefix, num] = shortMatch;
      const normalizedPrefix = prefix === "DCS" ? "BCS" : prefix;
      const paddedNum = num.padStart(3, "0");
      
      // Search for matching roll number pattern
      student = students.find(s => {
        const rollParts = s.roll.split("-");
        if (rollParts.length >= 4) {
          const rollPrefix = rollParts[1];
          const rollNum = rollParts[3];
          return rollPrefix === normalizedPrefix && rollNum === paddedNum;
        }
        return false;
      });
    }
  }
  
  // Filter out header rows
  if (student && (student.roll === "ROLL NO." || student.name === "NAME")) {
    return null;
  }
  
  return student || null;
}

/**
 * Get all BTech CSE students in a specific semester
 */
export function getBTechCSEStudentsBySemester(semester: string): Student[] {
  const students = studentsData.students as Student[];
  return students.filter(
    s =>
      s.stream === "B.TECH IN COMPUTER SCIENCE & ENGINEERING" &&
      s.currentSemester === semester &&
      s.roll !== "ROLL NO." &&
      s.name !== "NAME"
  );
}

/**
 * Format student information for display
 */
export function formatStudentInfo(student: Student): string {
  const semesterMap: Record<string, string> = {
    I: "1st",
    II: "2nd",
    III: "3rd",
    IV: "4th",
    V: "5th",
    VI: "6th",
    VII: "7th",
    VIII: "8th",
  };
  
  const semester = semesterMap[student.currentSemester] || student.currentSemester;
  const streamShort = student.stream
    .replace("B.TECH IN ", "")
    .replace("COMPUTER SCIENCE & ENGINEERING", "BTech CSE");
  
  return `${student.name} - ${streamShort} - Semester ${semester}`;
}

/**
 * Generate a friendly greeting message for a student
 */
export function generateStudentGreeting(student: Student): string {
  const semesterMap: Record<string, string> = {
    I: "1st",
    II: "2nd",
    III: "3rd",
    IV: "4th",
    V: "5th",
    VI: "6th",
    VII: "7th",
    VIII: "8th",
  };
  
  const semester = semesterMap[student.currentSemester] || student.currentSemester;
  const streamShort = student.stream
    .replace("B.TECH IN ", "")
    .replace("COMPUTER SCIENCE & ENGINEERING", "BTech CSE");
  
  // Extract just the first name
  const firstName = student.name.split(" ")[0];
  const title = student.name.includes("MR") || student.name.includes("MRS") || student.name.includes("MS")
    ? ""
    : "Mr. ";
  
  return `Hello there! I know you! You are ${title}${firstName} and you are from ${streamShort}, and your current ongoing semester is ${semester + 1}.`;
}
