/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GradeType = 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F' | 'IP';

export type CategoryType = 'Core' | 'Elective' | 'General' | 'Capstone';

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  grade: GradeType;
  semester: number;
  category: CategoryType;
  completionDate?: string;
}

export interface SkillScores {
  technical: number;     // Coding, Design, Labs
  theoretical: number;   // Mathematics, Complexity, Principles
  practical: number;     // Project-builds, Demos
  collaboration: number; // Teamwork, Presentations
  professionalism: number; // Code standards, Attendance, Deadlines
}

export type AdvisorNoteType = 'academic' | 'achievement' | 'warning' | 'general';

export interface AdvisorNote {
  id: string;
  date: string;
  author: string;
  note: string;
  type: AdvisorNoteType;
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  avatar: string; // Emoji character or initials config
  department: string;
  admissionYear: number;
  currentSemester: number;
  courses: Course[];
  skills: SkillScores;
  advisorNotes: AdvisorNote[];
  attendanceRate: number; // 0 to 100
  enrollmentType: 'Full-Time' | 'Part-Time' | 'Scholarship';
}

export interface DepartmentMetric {
  name: string;
  studentCount: number;
  averageGpa: number;
  completionRate: number; // Overall percentage completed
}
