/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Student } from '../types';
import { calculateGpa, calculateCreditsCompleted, calculateCompletionPercentage, evaluatePerformanceStatus } from '../utils/academicUtils';
import { Search, UserPlus, SlidersHorizontal, BookOpen, Clock, Layers, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudentListProps {
  students: Student[];
  onSelectStudent: (id: string) => void;
  onOpenAddStudent: () => void;
}

export default function StudentList({ students, onSelectStudent, onOpenAddStudent }: StudentListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [lowAttendanceOnly, setLowAttendanceOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Departments list for filter
  const departments = ['All', ...Array.from(new Set(students.map(s => s.department)))];
  
  // Status categories for filter
  const statuses = ['All', "Dean's List", 'Honor Roll', 'Good Standing', 'Academic Warning', 'Critical Review'];

  // Filter logic
  const filteredStudents = students.filter(student => {
    const gpa = calculateGpa(student.courses);
    const evaluation = evaluatePerformanceStatus(gpa, student.attendanceRate);
    
    // Text search matched against Name, Email, or roll number
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = selectedDept === 'All' || student.department === selectedDept;
    const matchesStatus = selectedStatus === 'All' || evaluation.status === selectedStatus;
    const matchesAttendance = !lowAttendanceOnly || student.attendanceRate < 80;

    return matchesSearch && matchesDept && matchesStatus && matchesAttendance;
  });

  return (
    <div id="student-list-container" className="space-y-4">
      {/* Search and Action Bar */}
      <div id="search-action-header" className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="student-search-input"
            type="text"
            placeholder="Search students by name, email, roll number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            id="toggle-filters-btn"
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center space-x-1.5 px-3.5 py-2 border rounded-xl text-xs font-semibold select-none cursor-pointer transition-all ${showFilters ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-950/40 dark:border-indigo-900 dark:text-indigo-300' : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 hover:bg-slate-50'}`}
          >
            <SlidersHorizontal size={14} />
            <span>Filters</span>
          </button>

          <button
            id="onboard-student-btn"
            onClick={onOpenAddStudent}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold px-4 py-2 select-none cursor-pointer transition-colors shadow-xs"
          >
            <UserPlus size={14} />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Advanced Filter Collapse Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            id="filters-collapse-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-slate-50 dark:bg-slate-950/30 border border-slate-100 dark:border-slate-850/60 rounded-xl">
              
              {/* Dept filter */}
              <div id="filter-dept-block" className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Department</label>
                <select
                  id="filter-dept-select"
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full py-1.5 px-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              {/* Performance status filter */}
              <div id="filter-status-block" className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Academic Standing</label>
                <select
                  id="filter-status-select"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full py-1.5 px-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              {/* Attendance warning checkbox flag */}
              <div id="filter-attendance-block" className="flex items-center pt-5 sm:pt-4">
                <label className="flex items-center space-x-2 cursor-pointer select-none">
                  <input
                    id="low-attendance-checkbox"
                    type="checkbox"
                    checked={lowAttendanceOnly}
                    onChange={(e) => setLowAttendanceOnly(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 border-slate-300 dark:border-slate-700 rounded-sm focus:ring-indigo-500"
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">Flag Low Attendance (&lt; 80%)</span>
                </label>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid of Student Cards */}
      <div id="student-grid-wrapper" className="pt-2">
        {filteredStudents.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-850 rounded-2xl flex flex-col items-center justify-center space-y-2">
            <Filter className="text-slate-300 dark:text-slate-600" size={32} />
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">No students found matching current filters</p>
            <p className="text-xs text-slate-400">Try modifying your search query or expanding status boundaries.</p>
          </div>
        ) : (
          <div id="active-students-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStudents.map((student, idx) => {
              const gpa = calculateGpa(student.courses);
              const completedCredits = calculateCreditsCompleted(student.courses);
              const progress = calculateCompletionPercentage(student.courses);
              const evaluation = evaluatePerformanceStatus(gpa, student.attendanceRate);

              return (
                <motion.div
                  id={`student-card-${student.id}`}
                  key={student.id}
                  onClick={() => onSelectStudent(student.id)}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 hover:border-indigo-100 dark:hover:border-slate-700 shadow-xs hover:shadow-md cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3 truncate">
                        <div id={`avatar-circle-${student.id}`} className="w-11 h-11 bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-xl rounded-2xl border border-slate-100 dark:border-slate-800">
                          {student.avatar || '🎓'}
                        </div>
                        <div className="truncate">
                          <h4 id={`student-name-text-${student.id}`} className="text-sm font-semibold text-slate-820 dark:text-slate-100 group-hover:text-indigo-600 transition-colors truncate">
                            {student.name}
                          </h4>
                          <p id={`student-rollNo-${student.id}`} className="text-[10px] text-slate-400 font-mono font-medium truncate">
                            {student.rollNumber}
                          </p>
                        </div>
                      </div>

                      <span id={`eval-badge-${student.id}`} className={`text-[10px] px-2.5 py-0.5 rounded-full border font-bold ${evaluation.bgColor} ${evaluation.color}`}>
                        {evaluation.status}
                      </span>
                    </div>

                    {/* Department Tag */}
                    <div className="flex items-center justify-between pb-1 border-b border-dashed border-slate-100 dark:border-slate-850">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Department</span>
                      <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        {student.department}
                      </span>
                    </div>

                    {/* Metric Quick Stats */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-50 dark:bg-slate-950/30 p-2.5 rounded-xl border border-slate-100/40 dark:border-slate-850/40">
                        <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-semibold">CUMULATIVE GPA</span>
                        <span className="font-extrabold text-sm text-slate-800 dark:text-slate-200">{gpa.toFixed(2)}</span>
                        <span className="text-[10px] text-slate-400"> / 4.0</span>
                      </div>
                      
                      <div className="bg-slate-50 dark:bg-slate-950/30 p-2.5 rounded-xl border border-slate-100/40 dark:border-slate-850/40">
                        <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-semibold">ATTENDANCE</span>
                        <span className={`font-extrabold text-sm ${student.attendanceRate < 80 ? 'text-rose-600 font-semibold' : 'text-slate-800 dark:text-slate-200'}`}>
                          {student.attendanceRate}%
                        </span>
                      </div>
                    </div>

                    {/* Completion Progress Tracker */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] text-slate-500 dark:text-slate-400 font-medium font-sans">
                        <span className="flex items-center gap-1">
                          <BookOpen size={10} />
                          {completedCredits} Credits Completed
                        </span>
                        <span className="font-mono font-bold">{progress}%</span>
                      </div>
                      
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          id={`progress-bar-inner-${student.id}`}
                          className="h-full bg-indigo-500 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Enrollment Detail Indicator Footer */}
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-3 mt-4 border-t border-slate-50 dark:border-slate-850">
                    <span className="flex items-center gap-1 font-mono">
                      <Clock size={10} />
                      Sem {student.currentSemester} (Yr {Math.ceil(student.currentSemester / 2)})
                    </span>
                    <span className="px-1.5 py-0.5 rounded-sm bg-slate-50 dark:bg-slate-850 font-mono text-slate-400">
                      {student.enrollmentType}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
