/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student, Course } from '../types';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'stud-1',
    name: 'Sophia Vance',
    rollNumber: 'CS-2023-0842',
    email: 'sophia.vance@college.edu',
    avatar: '🎓',
    department: 'Computer Science',
    admissionYear: 2023,
    currentSemester: 4,
    attendanceRate: 94,
    enrollmentType: 'Scholarship',
    skills: {
      technical: 92,
      theoretical: 84,
      practical: 95,
      collaboration: 78,
      professionalism: 88,
    },
    advisorNotes: [
      {
        id: 'note-1a',
        date: '2025-09-12',
        author: 'Dr. Alan Turing',
        note: 'Sophia has exceptional programming aptitude. Developed an outstanding web crawler for database indexing course.',
        type: 'achievement',
      },
      {
        id: 'note-1b',
        date: '2026-02-15',
        author: 'Prof. Grace Hopper',
        note: 'Mid-term evaluation: Maintaining high scores in OOP and Systems Architecture. Advised looking into summer research programs.',
        type: 'academic',
      }
    ],
    courses: [
      // Semester 1
      { id: 'c1', code: 'CS101', name: 'Intro to Computer Science', credits: 4, grade: 'A', semester: 1, category: 'Core' },
      { id: 'c2', code: 'MATH110', name: 'Calculus I', credits: 4, grade: 'A+', semester: 1, category: 'General' },
      { id: 'c3', code: 'ENG101', name: 'English Composition', credits: 3, grade: 'B+', semester: 1, category: 'General' },
      { id: 'c4', code: 'CS102', name: 'Intro to Programming Lab', credits: 2, grade: 'A+', semester: 1, category: 'Core' },
      // Semester 2
      { id: 'c5', code: 'CS201', name: 'Data Structures & Algorithms', credits: 4, grade: 'A', semester: 2, category: 'Core' },
      { id: 'c6', code: 'MATH120', name: 'Discrete Mathematics', credits: 4, grade: 'B', semester: 2, category: 'Core' },
      { id: 'c7', code: 'PHYS101', name: 'University Physics I', credits: 4, grade: 'B+', semester: 2, category: 'General' },
      // Semester 3
      { id: 'c8', code: 'CS301', name: 'Database Management Systems', credits: 4, grade: 'A+', semester: 3, category: 'Core' },
      { id: 'c9', code: 'CS305', name: 'Object Oriented Programming', credits: 4, grade: 'A', semester: 3, category: 'Core' },
      { id: 'c10', code: 'MATH201', name: 'Linear Algebra', credits: 3, grade: 'B+', semester: 3, category: 'General' },
      { id: 'c11', code: 'CS310', name: 'Computer Networks', credits: 3, grade: 'B', semester: 3, category: 'Core' },
      // Semester 4 (Current)
      { id: 'c12', code: 'CS401', name: 'Operating Systems', credits: 4, grade: 'IP', semester: 4, category: 'Core' },
      { id: 'c13', code: 'CS415', name: 'Software Engineering Elective', credits: 4, grade: 'IP', semester: 4, category: 'Elective' },
      { id: 'c14', code: 'LIT212', name: 'Creative Writing', credits: 3, grade: 'IP', semester: 4, category: 'General' },
      // Future Requirements
      { id: 'c15', code: 'CS501', name: 'Artificial Intelligence Core', credits: 4, grade: 'IP', semester: 5, category: 'Core' },
      { id: 'c16', code: 'CS512', name: 'Web Dev Stack', credits: 4, grade: 'IP', semester: 5, category: 'Elective' },
      { id: 'c17', code: 'CS601', name: 'Capstone Prep', credits: 2, grade: 'IP', semester: 6, category: 'Capstone' },
      { id: 'c18', code: 'CS602', name: 'Final Capstone Project', credits: 4, grade: 'IP', semester: 7, category: 'Capstone' }
    ]
  },
  {
    id: 'stud-2',
    name: 'Marcus Chen',
    rollNumber: 'DS-2023-1092',
    email: 'marcus.chen@college.edu',
    avatar: '📐',
    department: 'Data Science',
    admissionYear: 2023,
    currentSemester: 4,
    attendanceRate: 98,
    enrollmentType: 'Full-Time',
    skills: {
      technical: 96,
      theoretical: 92,
      practical: 88,
      collaboration: 82,
      professionalism: 90,
    },
    advisorNotes: [
      {
        id: 'note-2a',
        date: '2025-10-31',
        author: 'Dr. Ada Lovelace',
        note: 'Marcus demonstrated brilliant mathematical modeling in his Probability Theory projects. Ranked 1st in the mock hackathon.',
        type: 'achievement',
      }
    ],
    courses: [
      // Semester 1
      { id: 'c21', code: 'DS101', name: 'Intro to Data Science', credits: 4, grade: 'A+', semester: 1, category: 'Core' },
      { id: 'c22', code: 'MATH110', name: 'Calculus I', credits: 4, grade: 'A', semester: 1, category: 'General' },
      { id: 'c23', code: 'ENG101', name: 'English Composition', credits: 3, grade: 'A', semester: 1, category: 'General' },
      // Semester 2
      { id: 'c24', code: 'DS201', name: 'Python for Data Analytics', credits: 4, grade: 'A', semester: 2, category: 'Core' },
      { id: 'c25', code: 'MATH210', name: 'Probability & Statistics', credits: 4, grade: 'A+', semester: 2, category: 'Core' },
      { id: 'c26', code: 'CS101', name: 'Intro to Computer Science', credits: 4, grade: 'A', semester: 2, category: 'Core' },
      // Semester 3
      { id: 'c27', code: 'DS301', name: 'Statistical Inference', credits: 4, grade: 'A', semester: 3, category: 'Core' },
      { id: 'c28', code: 'DS302', name: 'Machine Learning Basics', credits: 4, grade: 'A+', semester: 3, category: 'Core' },
      { id: 'c29', code: 'MATH201', name: 'Linear Algebra', credits: 3, grade: 'A', semester: 3, category: 'Core' },
      // Semester 4 (Current)
      { id: 'c30', code: 'DS401', name: 'Data Visualization & Reporting', credits: 3, grade: 'IP', semester: 4, category: 'Elective' },
      { id: 'c31', code: 'DS402', name: 'Big Data Systems & Hadoop', credits: 4, grade: 'IP', semester: 4, category: 'Core' },
      { id: 'c32', code: 'MATH220', name: 'Multivariable Calculus', credits: 4, grade: 'IP', semester: 4, category: 'General' },
      // Future
      { id: 'c33', code: 'DS551', name: 'Deep Learning Practical', credits: 4, grade: 'IP', semester: 5, category: 'Elective' },
      { id: 'c34', code: 'DS600', name: 'Capstone Project Data', credits: 6, grade: 'IP', semester: 6, category: 'Capstone' }
    ]
  },
  {
    id: 'stud-3',
    name: 'Elena Rostova',
    rollNumber: 'ME-2022-0411',
    email: 'elena.rostova@college.edu',
    avatar: '⚙️',
    department: 'Mechanical Engineering',
    admissionYear: 2022,
    currentSemester: 6,
    attendanceRate: 88,
    enrollmentType: 'Full-Time',
    skills: {
      technical: 81,
      theoretical: 78,
      practical: 92,
      collaboration: 85,
      professionalism: 80,
    },
    advisorNotes: [
      {
        id: 'note-3a',
        date: '2024-11-12',
        author: 'Dr. Richard Feynman',
        note: 'Elena performs very well in laboratory setups and hardware prototype assemblies.',
        type: 'general',
      },
      {
        id: 'note-3b',
        date: '2025-04-05',
        author: 'Dr. James Watt',
        note: 'Struggled on Fluid Dynamics exam. Placed on visual tracking program. Advised tutor sessions.',
        type: 'warning',
      }
    ],
    courses: [
      // Semester 1
      { id: 'c41', code: 'ME101', name: 'Intro to Engineering Graphics', credits: 3, grade: 'B', semester: 1, category: 'Core' },
      { id: 'c42', code: 'MATH110', name: 'Calculus I', credits: 4, grade: 'C+', semester: 1, category: 'General' },
      { id: 'c43', code: 'PHYS101', name: 'University Physics I', credits: 4, grade: 'B', semester: 1, category: 'General' },
      // Semester 2
      { id: 'c44', code: 'ME201', name: 'Engineering Statics', credits: 3, grade: 'B', semester: 2, category: 'Core' },
      { id: 'c45', code: 'MATH120', name: 'Calculus II', credits: 4, grade: 'C', semester: 2, category: 'General' },
      { id: 'c46', code: 'PHYS102', name: 'University Physics II', credits: 4, grade: 'B', semester: 2, category: 'General' },
      // Semester 3
      { id: 'c47', code: 'ME301', name: 'Thermodynamics I', credits: 4, grade: 'C+', semester: 3, category: 'Core' },
      { id: 'c48', code: 'ME304', name: 'Engineering Dynamics', credits: 3, grade: 'C', semester: 3, category: 'Core' },
      { id: 'c49', code: 'MATH330', name: 'Differential Equations', credits: 4, grade: 'D', semester: 3, category: 'General' },
      // Semester 4
      { id: 'c50', code: 'ME401', name: 'Fluid Mechanics', credits: 4, grade: 'F', semester: 4, category: 'Core' },
      { id: 'c51', code: 'ME405', name: 'Mechanics of Materials', credits: 3, grade: 'B', semester: 4, category: 'Core' },
      { id: 'c52', code: 'ME410', name: 'Manufacturing Processes Lab', credits: 2, grade: 'A', semester: 4, category: 'Core' },
      // Semester 5
      { id: 'c53', code: 'ME501', name: 'Fluid Mechanics (Re-Take)', credits: 4, grade: 'B', semester: 5, category: 'Core' },
      { id: 'c54', code: 'ME505', name: 'Heat Transfer', credits: 4, grade: 'C+', semester: 5, category: 'Core' },
      { id: 'c55', code: 'ME510', name: 'Machine Component Design', credits: 4, grade: 'B+', semester: 5, category: 'Core' },
      // Semester 6 (Current)
      { id: 'c56', code: 'ME601', name: 'Control Systems Engineering', credits: 3, grade: 'IP', semester: 6, category: 'Core' },
      { id: 'c57', code: 'ME615', name: 'Vibration & Acoustics Lab', credits: 2, grade: 'IP', semester: 6, category: 'Core' },
      { id: 'c58', code: 'MGT301', name: 'Project Management & Ethics', credits: 3, grade: 'IP', semester: 6, category: 'General' },
      // Future
      { id: 'c59', code: 'ME700', name: 'Senior Capstone Design I', credits: 3, grade: 'IP', semester: 7, category: 'Capstone' },
      { id: 'c60', code: 'ME701', name: 'Senior Capstone Design II', credits: 3, grade: 'IP', semester: 8, category: 'Capstone' }
    ]
  },
  {
    id: 'stud-4',
    name: 'Devon Patel',
    rollNumber: 'BA-2024-0322',
    email: 'devon.patel@college.edu',
    avatar: '📈',
    department: 'Business Administration',
    admissionYear: 2024,
    currentSemester: 2,
    attendanceRate: 91,
    enrollmentType: 'Full-Time',
    skills: {
      technical: 72,
      theoretical: 80,
      practical: 86,
      collaboration: 94,
      professionalism: 85,
    },
    advisorNotes: [
      {
        id: 'note-4a',
        date: '2025-01-20',
        author: 'Dr. Peter Drucker',
        note: 'Excellent presentation capabilities in business strategy seminar. Energetic and collaborates well.',
        type: 'achievement',
      }
    ],
    courses: [
      // Semester 1
      { id: 'c61', code: 'BA101', name: 'Intro to Business Management', credits: 4, grade: 'A', semester: 1, category: 'Core' },
      { id: 'c62', code: 'ECON101', name: 'Microeconomics Principles', credits: 3, grade: 'B', semester: 1, category: 'Core' },
      { id: 'c63', code: 'ENG101', name: 'English Composition', credits: 3, grade: 'A', semester: 1, category: 'General' },
      { id: 'c64', code: 'MATH105', name: 'Business Math & Algebra', credits: 3, grade: 'B+', semester: 1, category: 'General' },
      // Semester 2 (Current)
      { id: 'c65', code: 'BA201', name: 'Financial Accounting Principles', credits: 4, grade: 'IP', semester: 2, category: 'Core' },
      { id: 'c66', code: 'ECON102', name: 'Macroeconomics Principles', credits: 3, grade: 'IP', semester: 2, category: 'Core' },
      { id: 'c67', code: 'MKT101', name: 'Foundations of Marketing', credits: 3, grade: 'IP', semester: 2, category: 'Elective' },
      { id: 'c68', code: 'COMM102', name: 'Public Speaking Seminar', credits: 2, grade: 'IP', semester: 2, category: 'General' },
      // Future Requirements
      { id: 'c69', code: 'BA350', name: 'Organizational Behavior', credits: 3, grade: 'IP', semester: 3, category: 'Core' },
      { id: 'c70', code: 'BA402', name: 'Global Supply Chain Logistics', credits: 3, grade: 'IP', semester: 4, category: 'Core' },
      { id: 'c71', code: 'BA490', name: 'Senior Business Capstone', credits: 6, grade: 'IP', semester: 6, category: 'Capstone' }
    ]
  },
  {
    id: 'stud-5',
    name: 'Aiko Tanaka',
    rollNumber: 'CS-2022-0925',
    email: 'aiko.tanaka@college.edu',
    avatar: '💻',
    department: 'Computer Science',
    admissionYear: 2022,
    currentSemester: 6,
    attendanceRate: 99,
    enrollmentType: 'Scholarship',
    skills: {
      technical: 98,
      theoretical: 95,
      practical: 94,
      collaboration: 90,
      professionalism: 98,
    },
    advisorNotes: [
      {
        id: 'note-5a',
        date: '2024-05-18',
        author: 'Prof. Grace Hopper',
        note: 'Completed all core algorithms courses with maximum grade. Outstanding logic.',
        type: 'achievement',
      },
      {
        id: 'note-5b',
        date: '2025-11-20',
        author: 'Dr. Alan Turing',
        note: 'Elected as lead tutor for Computer Science freshmen. Highly responsible.',
        type: 'achievement',
      }
    ],
    courses: [
      // Semester 1
      { id: 'c81', code: 'CS101', name: 'Intro to Computer Science', credits: 4, grade: 'A+', semester: 1, category: 'Core' },
      { id: 'c82', code: 'MATH110', name: 'Calculus I', credits: 4, grade: 'A+', semester: 1, category: 'General' },
      { id: 'c83', code: 'ENG101', name: 'English Composition', credits: 3, grade: 'A', semester: 1, category: 'General' },
      // Semester 2
      { id: 'c84', code: 'CS201', name: 'Data Structures & Algorithms', credits: 4, grade: 'A+', semester: 2, category: 'Core' },
      { id: 'c85', code: 'MATH120', name: 'Discrete Mathematics', credits: 4, grade: 'A', semester: 2, category: 'Core' },
      { id: 'c86', code: 'PHYS101', name: 'University Physics I', credits: 4, grade: 'A', semester: 2, category: 'General' },
      // Semester 3
      { id: 'c87', code: 'CS301', name: 'Database Management Systems', credits: 4, grade: 'A+', semester: 3, category: 'Core' },
      { id: 'c88', code: 'CS305', name: 'Object Oriented Programming', credits: 4, grade: 'A+', semester: 3, category: 'Core' },
      { id: 'c89', code: 'CS310', name: 'Computer Networks', credits: 3, grade: 'A', semester: 3, category: 'Core' },
      // Semester 4
      { id: 'c90', code: 'CS401', name: 'Operating Systems', credits: 4, grade: 'A+', semester: 4, category: 'Core' },
      { id: 'c91', code: 'CS415', name: 'Software Engineering Elective', credits: 4, grade: 'A', semester: 4, category: 'Elective' },
      // Semester 5
      { id: 'c92', code: 'CS501', name: 'Artificial Intelligence Core', credits: 4, grade: 'A+', semester: 5, category: 'Core' },
      { id: 'c93', code: 'CS512', name: 'Web Dev Stack', credits: 4, grade: 'A+', semester: 5, category: 'Elective' },
      // Semester 6 (Current)
      { id: 'c94', code: 'CS601', name: 'Capstone Prep', credits: 2, grade: 'IP', semester: 6, category: 'Capstone' },
      { id: 'c95', code: 'CS630', name: 'Distributed Systems', credits: 4, grade: 'IP', semester: 6, category: 'Core' },
      { id: 'c96', code: 'MATH402', name: 'Cryptography Foundations', credits: 3, grade: 'IP', semester: 6, category: 'General' },
      // Semester 7 & 8
      { id: 'c97', code: 'CS602', name: 'Final Capstone Project', credits: 4, grade: 'IP', semester: 7, category: 'Capstone' }
    ]
  },
  {
    id: 'stud-6',
    name: 'Ramon De Vega',
    rollNumber: 'BA-2023-0914',
    email: 'ramon.devega@college.edu',
    avatar: '💼',
    department: 'Business Administration',
    admissionYear: 2023,
    currentSemester: 4,
    attendanceRate: 72,
    enrollmentType: 'Part-Time',
    skills: {
      technical: 55,
      theoretical: 70,
      practical: 78,
      collaboration: 80,
      professionalism: 62,
    },
    advisorNotes: [
      {
        id: 'note-6a',
        date: '2025-11-10',
        author: 'Dr. Peter Drucker',
        note: 'Ramon missed several seminars recently due to work schedule conflicts. Attendance is at critical 72%. Need to review part-time arrangement suitability.',
        type: 'warning',
      }
    ],
    courses: [
      // Semester 1
      { id: 'c101', code: 'BA101', name: 'Intro to Business Management', credits: 4, grade: 'C+', semester: 1, category: 'Core' },
      { id: 'c102', code: 'ECON101', name: 'Microeconomics Principles', credits: 3, grade: 'C', semester: 1, category: 'Core' },
      { id: 'c103', code: 'ENG101', name: 'English Composition', credits: 3, grade: 'B', semester: 1, category: 'General' },
      // Semester 2
      { id: 'c104', code: 'BA201', name: 'Financial Accounting Principles', credits: 4, grade: 'C+', semester: 2, category: 'Core' },
      { id: 'c105', code: 'ECON102', name: 'Macroeconomics Principles', credits: 3, grade: 'C', semester: 2, category: 'Core' },
      // Semester 3
      { id: 'c106', code: 'MKT101', name: 'Foundations of Marketing', credits: 3, grade: 'C+', semester: 3, category: 'Elective' },
      { id: 'c107', code: 'BA350', name: 'Organizational Behavior', credits: 3, grade: 'B', semester: 3, category: 'Core' },
      // Semester 4 (Current)
      { id: 'c108', code: 'BA402', name: 'Global Supply Chain Logistics', credits: 3, grade: 'IP', semester: 4, category: 'Core' },
      { id: 'c109', code: 'COMM102', name: 'Public Speaking Seminar', credits: 2, grade: 'IP', semester: 4, category: 'General' }
    ]
  }
];

export const DEPARTMENTS = [
  'Computer Science',
  'Data Science',
  'Mechanical Engineering',
  'Business Administration'
];

export const COURSE_TEMPLATES: Record<string, Omit<Course, 'id' | 'grade' | 'semester'>[]> = {
  'Computer Science': [
    { code: 'CS101', name: 'Intro to Computer Science', credits: 4, category: 'Core' },
    { code: 'MATH110', name: 'Calculus I', credits: 4, category: 'General' },
    { code: 'ENG101', name: 'English Composition', credits: 3, category: 'General' },
    { code: 'CS102', name: 'Intro to Programming Lab', credits: 2, category: 'Core' },
    { code: 'CS201', name: 'Data Structures & Algorithms', credits: 4, category: 'Core' },
    { code: 'MATH120', name: 'Discrete Mathematics', credits: 4, category: 'Core' },
    { code: 'PHYS101', name: 'University Physics I', credits: 4, category: 'General' },
    { code: 'CS301', name: 'Database Management Systems', credits: 4, category: 'Core' },
    { code: 'CS305', name: 'Object Oriented Programming', credits: 4, category: 'Core' },
    { code: 'MATH201', name: 'Linear Algebra', credits: 3, category: 'General' },
    { code: 'CS310', name: 'Computer Networks', credits: 3, category: 'Core' },
    { code: 'CS401', name: 'Operating Systems', credits: 4, category: 'Core' },
    { code: 'CS415', name: 'Software Engineering Elective', credits: 4, category: 'Elective' },
    { code: 'CS501', name: 'Artificial Intelligence Core', credits: 4, category: 'Core' },
    { code: 'CS512', name: 'Web Dev Stack', credits: 4, category: 'Elective' },
    { code: 'CS601', name: 'Capstone Prep', credits: 2, category: 'Capstone' },
    { code: 'CS602', name: 'Final Capstone Project', credits: 4, category: 'Capstone' }
  ],
  'Data Science': [
    { code: 'DS101', name: 'Intro to Data Science', credits: 4, category: 'Core' },
    { code: 'MATH110', name: 'Calculus I', credits: 4, category: 'General' },
    { code: 'ENG101', name: 'English Composition', credits: 3, category: 'General' },
    { code: 'DS201', name: 'Python for Data Analytics', credits: 4, category: 'Core' },
    { code: 'MATH210', name: 'Probability & Statistics', credits: 4, category: 'Core' },
    { code: 'CS101', name: 'Intro to Computer Science', credits: 4, category: 'Core' },
    { code: 'DS301', name: 'Statistical Inference', credits: 4, category: 'Core' },
    { code: 'DS302', name: 'Machine Learning Basics', credits: 4, category: 'Core' },
    { code: 'MATH201', name: 'Linear Algebra', credits: 3, category: 'Core' },
    { code: 'DS401', name: 'Data Visualization & Reporting', credits: 3, category: 'Elective' },
    { code: 'DS402', name: 'Big Data Systems & Hadoop', credits: 4, category: 'Core' },
    { code: 'MATH220', name: 'Multivariable Calculus', credits: 4, category: 'General' },
    { code: 'DS551', name: 'Deep Learning Practical', credits: 4, category: 'Elective' },
    { code: 'DS600', name: 'Capstone Project Data', credits: 6, category: 'Capstone' }
  ],
  'Mechanical Engineering': [
    { code: 'ME101', name: 'Intro to Engineering Graphics', credits: 3, category: 'Core' },
    { code: 'MATH110', name: 'Calculus I', credits: 4, category: 'General' },
    { code: 'PHYS101', name: 'University Physics I', credits: 4, category: 'General' },
    { code: 'ME201', name: 'Engineering Statics', credits: 3, category: 'Core' },
    { code: 'MATH120', name: 'Calculus II', credits: 4, category: 'General' },
    { code: 'PHYS102', name: 'University Physics II', credits: 4, category: 'General' },
    { code: 'ME301', name: 'Thermodynamics I', credits: 4, category: 'Core' },
    { code: 'ME304', name: 'Engineering Dynamics', credits: 3, category: 'Core' },
    { code: 'MATH330', name: 'Differential Equations', credits: 4, category: 'General' },
    { code: 'ME401', name: 'Fluid Mechanics', credits: 4, category: 'Core' },
    { code: 'ME405', name: 'Mechanics of Materials', credits: 3, category: 'Core' },
    { code: 'ME410', name: 'Manufacturing Processes Lab', credits: 2, category: 'Core' },
    { code: 'ME505', name: 'Heat Transfer', credits: 4, category: 'Core' },
    { code: 'ME510', name: 'Machine Component Design', credits: 4, category: 'Core' },
    { code: 'ME601', name: 'Control Systems Engineering', credits: 3, category: 'Core' },
    { code: 'ME615', name: 'Vibration & Acoustics Lab', credits: 2, category: 'Core' },
    { code: 'ME700', name: 'Senior Capstone Design I', credits: 3, category: 'Capstone' }
  ],
  'Business Administration': [
    { code: 'BA101', name: 'Intro to Business Management', credits: 4, category: 'Core' },
    { code: 'ECON101', name: 'Microeconomics Principles', credits: 3, category: 'Core' },
    { code: 'ENG101', name: 'English Composition', credits: 3, category: 'General' },
    { code: 'MATH105', name: 'Business Math & Algebra', credits: 3, category: 'General' },
    { code: 'BA201', name: 'Financial Accounting Principles', credits: 4, category: 'Core' },
    { code: 'ECON102', name: 'Macroeconomics Principles', credits: 3, category: 'Core' },
    { code: 'MKT101', name: 'Foundations of Marketing', credits: 3, category: 'Elective' },
    { code: 'COMM102', name: 'Public Speaking Seminar', credits: 2, category: 'General' },
    { code: 'BA350', name: 'Organizational Behavior', credits: 3, category: 'Core' },
    { code: 'BA402', name: 'Global Supply Chain Logistics', credits: 3, category: 'Core' },
    { code: 'BA490', name: 'Senior Business Capstone', credits: 6, category: 'Capstone' }
  ]
};
