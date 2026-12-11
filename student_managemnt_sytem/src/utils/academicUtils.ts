/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Course, GradeType, Student } from '../types';

export const GRADE_POINTS: Record<GradeType, number | null> = {
  'A+': 4.0,
  'A': 4.0,
  'B+': 3.5,
  'B': 3.0,
  'C+': 2.5,
  'C': 2.0,
  'D': 1.0,
  'F': 0.0,
  'IP': null, // In Progress courses have no numeric grade point yet
};

/**
 * Calculates cumulative GPA for a list of courses.
 * IP (In Progress) courses are excluded from GPA calculation.
 */
export function calculateGpa(courses: Course[]): number {
  let totalPoints = 0;
  let totalGradedCredits = 0;

  for (const course of courses) {
    const pts = GRADE_POINTS[course.grade];
    if (pts !== null && course.grade !== 'IP') {
      totalPoints += pts * course.credits;
      totalGradedCredits += course.credits;
    }
  }

  if (totalGradedCredits === 0) return 0;
  return Math.round((totalPoints / totalGradedCredits) * 100) / 100;
}

/**
 * Calculates GPA for a specific semester
 */
export function calculateSemesterGpa(courses: Course[], semester: number): number {
  const semCourses = courses.filter(c => c.semester === semester);
  return calculateGpa(semCourses);
}

/**
 * Calculates total credits completed (any passing grade distinct from 'F' and 'IP')
 */
export function calculateCreditsCompleted(courses: Course[]): number {
  return courses
    .filter(c => c.grade !== 'IP' && c.grade !== 'F')
    .reduce((sum, c) => sum + c.credits, 0);
}

/**
 * Calculates total credits in progress
 */
export function calculateCreditsInProgress(courses: Course[]): number {
  return courses
    .filter(c => c.grade === 'IP')
    .reduce((sum, c) => sum + c.credits, 0);
}

/**
 * Calculates the percentage towards graduation completion (out of 120 required credits)
 */
export function calculateCompletionPercentage(courses: Course[], totalRequiredCredits = 120): number {
  const completed = calculateCreditsCompleted(courses);
  return Math.min(100, Math.round((completed / totalRequiredCredits) * 100));
}

/**
 * Evaluates performance status based on GPA and attendance
 */
export interface PerformanceStatus {
  status: 'Dean\'s List' | 'Honor Roll' | 'Good Standing' | 'Academic Warning' | 'Critical Review';
  color: string;
  bgColor: string;
}

export function evaluatePerformanceStatus(gpa: number, attendance: number): PerformanceStatus {
  if (gpa < 2.0 || attendance < 75) {
    return {
      status: 'Critical Review',
      color: 'text-red-600 dark:text-red-400 border-red-200 dark:border-red-900',
      bgColor: 'bg-red-50 dark:bg-red-950/30',
    };
  }
  if (gpa >= 2.0 && gpa < 2.5) {
    return {
      status: 'Academic Warning',
      color: 'text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900',
      bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    };
  }
  if (gpa >= 3.8) {
    return {
      status: 'Dean\'s List',
      color: 'text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    };
  }
  if (gpa >= 3.5 && gpa < 3.8) {
    return {
      status: 'Honor Roll',
      color: 'text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
    };
  }
  return {
    status: 'Good Standing',
    color: 'text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
  };
}

/**
 * Calculates distribution of credits completion by category
 */
export function calculateCategoryCompletion(courses: Course[]): Record<string, { completed: number; target: number }> {
  const categories = {
    Core: { completed: 0, target: 60 },
    Elective: { completed: 0, target: 30 },
    General: { completed: 0, target: 24 },
    Capstone: { completed: 0, target: 6 },
  };

  for (const course of courses) {
    if (course.grade !== 'IP' && course.grade !== 'F') {
      if (course.category in categories) {
        categories[course.category as keyof typeof categories].completed += course.credits;
      }
    }
  }

  return categories;
}
