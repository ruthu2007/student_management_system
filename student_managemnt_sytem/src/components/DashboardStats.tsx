/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student } from '../types';
import { calculateGpa, evaluatePerformanceStatus } from '../utils/academicUtils';
import { Users, BookOpen, AlertCircle, Award, Percent, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardStatsProps {
  students: Student[];
  onSelectStudent: (id: string) => void;
}

export default function DashboardStats({ students, onSelectStudent }: DashboardStatsProps) {
  // Aggregate stats
  const totalStudents = students.length;
  
  const averageGpa = totalStudents > 0
    ? Math.round((students.reduce((sum, s) => sum + calculateGpa(s.courses), 0) / totalStudents) * 100) / 100
    : 0;

  const averageAttendance = totalStudents > 0
    ? Math.round(students.reduce((sum, s) => sum + s.attendanceRate, 0) / totalStudents)
    : 0;

  // Evaluate performance counts
  let criticalCount = 0;
  let honorCount = 0;
  const honorStudents: { student: Student; gpa: number }[] = [];

  students.forEach(s => {
    const gpa = calculateGpa(s.courses);
    const evaluation = evaluatePerformanceStatus(gpa, s.attendanceRate);
    if (evaluation.status === 'Critical Review' || evaluation.status === 'Academic Warning') {
      criticalCount++;
    }
    if (evaluation.status === "Dean's List" || evaluation.status === 'Honor Roll') {
      honorCount++;
      honorStudents.push({ student: s, gpa });
    }
  });

  // Sort honor students by GPA
  honorStudents.sort((a, b) => b.gpa - a.gpa);

  // Group by department
  const departmentBreakdown = students.reduce((acc, s) => {
    const gpa = calculateGpa(s.courses);
    if (!acc[s.department]) {
      acc[s.department] = { count: 0, totalGpa: 0 };
    }
    acc[s.department].count += 1;
    acc[s.department].totalGpa += gpa;
    return acc;
  }, {} as Record<string, { count: number; totalGpa: number }>);

  const deptStats = Object.keys(departmentBreakdown).map(dept => ({
    name: dept,
    count: departmentBreakdown[dept].count,
    avgGpa: Math.round((departmentBreakdown[dept].totalGpa / departmentBreakdown[dept].count) * 100) / 100
  }));

  // Find max GPA and count for SVG chart scaling
  const maxDeptGpa = Math.max(...deptStats.map(d => d.avgGpa), 4.0);
  const maxDeptCount = Math.max(...deptStats.map(d => d.count), 1);

  return (
    <div id="dashboard-analytics-root" className="space-y-6">
      {/* Metrics Grid */}
      <div id="dashboard-metrics-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Students */}
        <motion.div
          id="stat-card-total-students"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex items-center justify-between"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Enrollment</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{totalStudents}</h3>
            <span className="text-xs text-emerald-600 font-medium">Active College Registry</span>
          </div>
          <div id="stat-icon-wrapper-1" className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <Users size={24} />
          </div>
        </motion.div>

        {/* Card 2: Average GPA */}
        <motion.div
          id="stat-card-avg-gpa"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex items-center justify-between"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Average GPA</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{averageGpa} <span className="text-sm text-slate-400 font-normal">/ 4.0</span></h3>
            <span className={`text-xs font-medium ${averageGpa >= 3.0 ? 'text-emerald-600' : 'text-amber-600'}`}>
              {averageGpa >= 3.0 ? 'Satisfactory Performance' : 'Under Review Target'}
            </span>
          </div>
          <div id="stat-icon-wrapper-2" className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <BookOpen size={24} />
          </div>
        </motion.div>

        {/* Card 3: Attendance */}
        <motion.div
          id="stat-card-avg-attendance"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex items-center justify-between"
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Attendance Rate</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{averageAttendance}%</h3>
            <span className={`text-xs font-medium ${averageAttendance >= 85 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {averageAttendance >= 85 ? 'Excellent lecture engagement' : 'Unexcused Absence Warnings'}
            </span>
          </div>
          <div id="stat-icon-wrapper-3" className="p-3 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-xl">
            <Percent size={24} />
          </div>
        </motion.div>

        {/* Card 4: Critical Action Warnings */}
        <motion.div
          id="stat-card-critical-count"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex items-center justify-between"
          style={{ contentVisibility: 'auto' }}
        >
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider font-sans">Under Warnings</p>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{criticalCount}</h3>
            <span className={`text-xs font-medium ${criticalCount === 0 ? 'text-emerald-600' : 'text-rose-600 animate-pulse'}`}>
              {criticalCount === 0 ? 'No urgent cases detected' : 'Requires dynamic counselor review'}
            </span>
          </div>
          <div id="stat-icon-wrapper-4" className={`p-3 rounded-xl ${criticalCount > 0 ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400' : 'bg-slate-50 dark:bg-slate-850 text-slate-400'}`}>
            <AlertCircle size={24} />
          </div>
        </motion.div>
      </div>

      {/* Visual Analytics Hub */}
      <div id="analytics-section-bento" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* GPA Breakdown Custom Chart */}
        <div id="dept-gpa-chart-container" className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
          <div>
            <h4 id="dept-analysis-hdr" className="text-base font-semibold text-slate-900 dark:text-white">Department Performance Index</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">Average GPA and enrollment tracking per college sector</p>
          </div>

          <div id="dept-svg-chart" className="space-y-6 pt-2">
            {deptStats.length === 0 ? (
              <p className="text-center py-8 text-xs text-slate-400">No department metrics available.</p>
            ) : (
              deptStats.map((dept, idx) => {
                const gpaPercent = (dept.avgGpa / 4.0) * 100;
                const countPercent = (dept.count / maxDeptCount) * 100;
                
                return (
                  <div id={`dept-row-${idx}`} key={dept.name} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <div className="space-y-0.5">
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{dept.name}</span>
                        <div className="flex items-center space-x-2 text-xs text-slate-400">
                          <span className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] font-mono font-medium">
                            {dept.count} {dept.count === 1 ? 'student' : 'students'}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{dept.avgGpa.toFixed(2)}</span>
                        <span className="text-[10px] text-slate-400 block font-mono">GPA Score</span>
                      </div>
                    </div>

                    {/* Bar Chart Bars */}
                    <div id={`dept-bars-container-${idx}`} className="space-y-1">
                      {/* GPA progress */}
                      <div className="relative h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          id={`dept-gpa-bar-${idx}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${gpaPercent}%` }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
                        />
                      </div>
                      
                      {/* Count progress (represented as dot indicator or second hairline bar) */}
                      <div className="relative h-1 bg-slate-50 dark:bg-slate-850 rounded-full overflow-hidden">
                        <motion.div
                          id={`dept-count-bar-${idx}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${countPercent}%` }}
                          transition={{ duration: 0.8, delay: idx * 0.1 + 0.1 }}
                          className="absolute top-0 left-0 h-full bg-emerald-400 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Honors, Leaders & Accomplishments board */}
        <div id="honors-card-container" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 id="honors-list-hdr" className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Award size={18} className="text-indigo-600" />
                  Honor Roll Leaders
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Top scholars with GPA of 3.5 or superior</p>
              </div>
              <span id="honors-count-badge" className="bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 text-xs px-2.5 py-1 rounded-full font-bold font-mono">
                {honorCount}
              </span>
            </div>

            <div id="honors-scroller" className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[300px] overflow-y-auto pr-1">
              {honorStudents.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  No scholars currently indexed in this classification.
                </div>
              ) : (
                honorStudents.slice(0, 5).map(({ student, gpa }) => (
                  <div
                    id={`honor-row-${student.id}`}
                    key={student.id}
                    onClick={() => onSelectStudent(student.id)}
                    className="py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-850/40 px-2 rounded-xl transition-all cursor-pointer group"
                  >
                    <div className="flex items-center space-x-3">
                      <div id={`honor-avatar-${student.id}`} className="w-9 h-9 bg-indigo-50/50 dark:bg-slate-800 flex items-center justify-center text-lg rounded-xl">
                        {student.avatar || '🎓'}
                      </div>
                      <div className="truncate max-w-[130px]">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 truncate transition-colors">
                          {student.name}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">{student.department}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-extrabold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-100 dark:border-emerald-900">
                        {gpa.toFixed(2)}
                      </span>
                      <ChevronRight size={14} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div id="honors-motivational-panel" className="bg-slate-50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850/60">
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-sans">
              To quality for the <b>Dean's List</b>, students must achieve a GPA of 3.80 or greater. The list receives updates dynamically per semester grades.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
