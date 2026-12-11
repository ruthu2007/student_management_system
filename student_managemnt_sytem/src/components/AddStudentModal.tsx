/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Student, Course, GradeType } from '../types';
import { DEPARTMENTS, COURSE_TEMPLATES } from '../data/initialData';
import { X, User, Mail, Hash, Landmark, Sparkles, BookCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface AddStudentModalProps {
  onClose: () => void;
  onAddStudent: (student: Student) => void;
}

const EMOJIS = ['🎓', '💻', '📐', '⚙️', '💼', '🔬', '🎨', '🧠', '✍️', '🧬'];

export default function AddStudentModal({ onClose, onAddStudent }: AddStudentModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [enrollmentType, setEnrollmentType] = useState<'Full-Time' | 'Part-Time' | 'Scholarship'>('Full-Time');
  const [semester, setSemester] = useState(1);
  const [avatar, setAvatar] = useState(EMOJIS[0]);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const validate = () => {
    const newErrors: { name?: string; email?: string } = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please provide a valid college email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Generate roll number automatically representing department and current year
    const randRoll = Math.floor(1000 + Math.random() * 9000);
    const deptPrefix = department === 'Computer Science' ? 'CS' :
                       department === 'Data Science' ? 'DS' :
                       department === 'Mechanical Engineering' ? 'ME' : 'BA';
    const autoRollNo = `${deptPrefix}-2026-${randRoll}`;

    // Grab curriculum templates for selected department
    const templates = COURSE_TEMPLATES[department] || [];
    
    // Convert template courses to concrete Course objects
    // If the student is admitted into semester 1-8, those courses under their current semester are 'IP' (In Progress). 
    // Higher semester courses are 'IP', and previous semester courses are pre-loaded with passing grades ('B' or 'A') to represent historic completion!
    const concreteCourses: Course[] = templates.map((tmpl, idx) => {
      // Simplistic rule: assign course semester based on templates array pacing
      // E.g. 3-4 courses per semester
      const computedSem = Math.min(8, Math.floor(idx / 3.2) + 1);
      
      let grade: GradeType = 'IP';
      if (computedSem < semester) {
        // High historic grades for scholarship, passing grades for others
        const randomGrades: GradeType[] = ['A', 'B+', 'B', 'C+', 'C'];
        const scholarshipGrades: GradeType[] = ['A+', 'A', 'B+'];
        const options = enrollmentType === 'Scholarship' ? scholarshipGrades : randomGrades;
        grade = options[Math.floor(Math.random() * options.length)];
      }

      return {
        id: `course-new-${idx}-${Math.random().toString(36).substr(2, 5)}`,
        code: tmpl.code,
        name: tmpl.name,
        credits: tmpl.credits,
        grade,
        semester: computedSem,
        category: tmpl.category
      };
    });

    const newStudent: Student = {
      id: `stud-${Math.random().toString(36).substr(2, 9)}`,
      name,
      rollNumber: autoRollNo,
      email,
      avatar,
      department,
      admissionYear: 2026,
      currentSemester: semester,
      attendanceRate: 100, // Starts fresh with perfect attendance
      enrollmentType,
      skills: {
        // Average baseline skills for a freshman
        technical: 50 + Math.floor(Math.random() * 20),
        theoretical: 50 + Math.floor(Math.random() * 20),
        practical: 45 + Math.floor(Math.random() * 20),
        collaboration: 60 + Math.floor(Math.random() * 15),
        professionalism: 70 + Math.floor(Math.random() * 15),
      },
      advisorNotes: [
        {
          id: `note-init-${Math.random().toString(36).substr(2, 5)}`,
          date: new Date().toISOString().split('T')[0],
          author: 'Office of Registrar',
          note: `Student successfully admitted into ${department} curriculum under the ${enrollmentType} modality.`,
          type: 'general',
        }
      ],
      courses: concreteCourses
    };

    onAddStudent(newStudent);
  };

  return (
    <div id="modal-overlay" className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <motion.div
        id="modal-content"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/20">
          <div className="flex items-center space-x-2">
            <BookCheck size={18} className="text-indigo-600" />
            <h3 id="modal-title" className="text-base font-bold text-slate-800 dark:text-white">Admin Admittance Portal</h3>
          </div>
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="p-1 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Student Profile Identity Input */}
          <div className="space-y-4">
            
            {/* Input: Name */}
            <div id="modal-input-name" className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Full Name</label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="add-student-name-field"
                  type="text"
                  placeholder="e.g. Johnathan Smith"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
                  }}
                  className={`w-full pl-9 pr-3 py-1.5 border rounded-xl text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white dark:bg-slate-950/20 ${errors.name ? 'border-rose-400' : 'border-slate-200 dark:border-slate-800'}`}
                />
              </div>
              {errors.name && <p className="text-[10px] text-rose-500 font-semibold">{errors.name}</p>}
            </div>

            {/* Input: Email */}
            <div id="modal-input-email" className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">College Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="add-student-email-field"
                  type="email"
                  placeholder="e.g. j.smith@college.edu"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
                  }}
                  className={`w-full pl-9 pr-3 py-1.5 border rounded-xl text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white dark:bg-slate-950/20 ${errors.email ? 'border-rose-400' : 'border-slate-200 dark:border-slate-800'}`}
                />
              </div>
              {errors.email && <p className="text-[10px] text-rose-500 font-semibold">{errors.email}</p>}
            </div>

            {/* Grid Selects: Dept & Semester */}
            <div className="grid grid-cols-2 gap-4">
              <div id="modal-input-dept" className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Department Track</label>
                <div className="relative">
                  <Landmark size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    id="add-student-dept-select"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full pl-9 pr-2 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none text-slate-700 dark:text-slate-300 focus:ring-1 focus:ring-indigo-500"
                  >
                    {DEPARTMENTS.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div id="modal-input-semester" className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Admitted Semester</label>
                <select
                  id="add-student-sem-select"
                  value={semester}
                  onChange={(e) => setSemester(Number(e.target.value))}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none text-slate-700 dark:text-slate-300 focus:ring-1 focus:ring-indigo-500"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={sem}>Semester {sem} (Yr {Math.ceil(sem / 2)})</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Enrollment Options */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Enrollment Modality</label>
              <div id="modality-radio-group" className="grid grid-cols-3 gap-2">
                {(['Full-Time', 'Part-Time', 'Scholarship'] as const).map(type => (
                  <button
                    id={`enrollment-btn-${type.replace(' ', '-')}`}
                    key={type}
                    type="button"
                    onClick={() => setEnrollmentType(type)}
                    className={`px-3 py-2 border rounded-xl text-xs font-semibold select-none cursor-pointer text-center transition-all ${enrollmentType === type ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs' : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 hover:bg-slate-50'}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Avatar picker selection */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
                <Sparkles size={11} className="text-yellow-500" />
                Student Badge Profile Icon
              </label>
              <div id="avatar-emoji-grid" className="flex items-center space-x-2 overflow-x-auto py-1">
                {EMOJIS.map(emo => (
                  <button
                    id={`avatar-emo-${emo}`}
                    key={emo}
                    type="button"
                    onClick={() => setAvatar(emo)}
                    className={`w-9 h-9 text-lg flex items-center justify-center rounded-xl p-0 cursor-pointer transition-all border ${avatar === emo ? 'bg-slate-100 border-indigo-500 ring-2 ring-indigo-50 dark:bg-slate-800' : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800'}`}
                  >
                    {emo}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Action buttons footer */}
          <div id="onboard-submit-footer" className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end space-x-2">
            <button
              id="cancel-admittance"
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold hover:bg-slate-50 text-slate-500 cursor-pointer select-none"
            >
              Cancel
            </button>
            <button
              id="submit-admittance"
              type="submit"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer select-none"
            >
              Confirm Admittance
            </button>
          </div>

        </form>
      </motion.div>
    </div>
  );
}
