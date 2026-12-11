/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useMemo } from 'react';
import { Course, Student, GradeType, CategoryType, AdvisorNote } from '../types';
import {
  calculateGpa,
  calculateSemesterGpa,
  calculateCreditsCompleted,
  calculateCreditsInProgress,
  calculateCompletionPercentage,
  evaluatePerformanceStatus,
  calculateCategoryCompletion,
} from '../utils/academicUtils';
import {
  ArrowLeft,
  GraduationCap,
  Calendar,
  AlertTriangle,
  FileText,
  UserCheck,
  Award,
  Plus,
  Trash2,
  TrendingUp,
  Sliders,
  Sparkles,
  Send,
  Download,
  CheckCircle,
  HelpCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudentDetailProps {
  student: Student;
  onBack: () => void;
  onUpdateStudent: (student: Student) => void;
}

export default function StudentDetail({ student, onBack, onUpdateStudent }: StudentDetailProps) {
  const [activeTab, setActiveTab] = useState<'grades' | 'skills' | 'whatif' | 'advisor'>('grades');
  const [selectedSemesterTab, setSelectedSemesterTab] = useState<number>(student.currentSemester);
  
  // Custom Course Form State
  const [newCourseCode, setNewCourseCode] = useState('');
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseCredits, setNewCourseCredits] = useState(3);
  const [newCourseCategory, setNewCourseCategory] = useState<CategoryType>('Core');
  const [newCourseGrade, setNewCourseGrade] = useState<GradeType>('IP');
  const [showAddCourseForm, setShowAddCourseForm] = useState(false);

  // Counselor Note State
  const [newNoteText, setNewNoteText] = useState('');
  const [newNoteType, setNewNoteType] = useState<'academic' | 'achievement' | 'warning' | 'general'>('general');

  // Certificate / Degree Audit Download Simulation Overlay
  const [certOverlay, setCertOverlay] = useState(false);

  // Computations
  const gpa = useMemo(() => calculateGpa(student.courses), [student.courses]);
  const completedCredits = useMemo(() => calculateCreditsCompleted(student.courses), [student.courses]);
  const ipCredits = useMemo(() => calculateCreditsInProgress(student.courses), [student.courses]);
  const progressPercent = useMemo(() => calculateCompletionPercentage(student.courses), [student.courses]);
  const evaluation = useMemo(() => evaluatePerformanceStatus(gpa, student.attendanceRate), [gpa, student.attendanceRate]);
  const categorySummary = useMemo(() => calculateCategoryCompletion(student.courses), [student.courses]);

  // Semester listing
  const semestersList = [1, 2, 3, 4, 5, 6, 7, 8];

  // Helper: edit an individual course's grade
  const handleGradeChange = (courseId: string, newGrade: GradeType) => {
    const updatedCourses = student.courses.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          grade: newGrade,
          completionDate: newGrade !== 'IP' && newGrade !== 'F' ? new Date().toISOString().split('T')[0] : undefined
        };
      }
      return course;
    });

    onUpdateStudent({
      ...student,
      courses: updatedCourses
    });
  };

  // Helper: Add a course
  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseCode.trim() || !newCourseName.trim()) return;

    const newCourse: Course = {
      id: `course-user-${Math.random().toString(36).substr(2, 5)}`,
      code: newCourseCode.toUpperCase().trim(),
      name: newCourseName.trim(),
      credits: Number(newCourseCredits),
      grade: newCourseGrade,
      semester: selectedSemesterTab,
      category: newCourseCategory,
      completionDate: newCourseGrade !== 'IP' && newCourseGrade !== 'F' ? new Date().toISOString().split('T')[0] : undefined
    };

    onUpdateStudent({
      ...student,
      courses: [...student.courses, newCourse]
    });

    // Reset Form
    setNewCourseCode('');
    setNewCourseName('');
    setShowAddCourseForm(false);
  };

  // Helper: Delete a custom course
  const handleDeleteCourse = (courseId: string) => {
    onUpdateStudent({
      ...student,
      courses: student.courses.filter(c => c.id !== courseId)
    });
  };

  // Helper: Update a dynamic skill scores
  const handleSkillSliderChange = (skillKey: keyof typeof student.skills, val: number) => {
    onUpdateStudent({
      ...student,
      skills: {
        ...student.skills,
        [skillKey]: val
      }
    });
  };

  // Helper: Write a counselor note
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    const newNote: AdvisorNote = {
      id: `note-added-${Math.random().toString(36).substr(2, 5)}`,
      date: new Date().toISOString().split('T')[0],
      author: 'Academic Counselor (You)',
      note: newNoteText.trim(),
      type: newNoteType
    };

    onUpdateStudent({
      ...student,
      advisorNotes: [newNote, ...student.advisorNotes]
    });

    setNewNoteText('');
  };

  // What-If GPA Planner simulator simulation
  const [whatIfGrades, setWhatIfGrades] = useState<Record<string, GradeType>>({});

  const simulatedGpa = useMemo(() => {
    const backupCourses = student.courses.map(course => {
      if (course.grade === 'IP' && whatIfGrades[course.id]) {
        return { ...course, grade: whatIfGrades[course.id] };
      }
      return course;
    });
    return calculateGpa(backupCourses);
  }, [student.courses, whatIfGrades]);

  // Intelligent local counselor advisor rules builder
  const generatedCounselorReview = useMemo(() => {
    const warnings: string[] = [];
    const accomplishments: string[] = [];
    const recommendations: string[] = [];
    
    // Evaluate cumulative metrics
    if (gpa >= 3.8) {
      accomplishments.push('Exquisite academic pedigree. Maintains a top-tier Standing and is highly competitive for departmental honors.');
    } else if (gpa >= 3.5) {
      accomplishments.push('Solid Academic Standing. Strong grasp of material, on track for Honors graduation.');
    } else if (gpa < 2.0) {
      warnings.push('Cumulative GPA is currently critically below graduation criteria (2.0 threshold). Academic probation is possible.');
    }

    if (student.attendanceRate < 80) {
      warnings.push(`Extreme attendance shortage (${student.attendanceRate}%). Classroom exposure standards require at least 80% to retain course credit eligibility.`);
    } else if (student.attendanceRate >= 95) {
      accomplishments.push(`Impeccable classroom presence (${student.attendanceRate}% attendance). Demonstrates incredible punctuality and engagement.`);
    }

    // Evaluate fail courses
    const failedCourses = student.courses.filter(c => c.grade === 'F');
    if (failedCourses.length > 0) {
      warnings.push(`Identified failed credits: ${failedCourses.map(c => c.code).join(', ')}. These required courses must be schedule-retaken immediately.`);
      recommendations.push('Schedule a remedial counseling block to adjust next semester load to prioritize repeating failed Core modules.');
    }

    // Evaluate category completions
    const categories = ['Core', 'Elective', 'General', 'Capstone'] as const;
    const lackingCategories = categories.filter(cat => categorySummary[cat].completed < (categorySummary[cat].target * 0.4));
    if (lackingCategories.length > 0) {
      recommendations.push(`Select additional courses in the following sectors next term to balance credit targets: ${lackingCategories.join(', ')}.`);
    }

    // Default suggestions based on department
    if (student.department === 'Computer Science') {
      recommendations.push('Review GitHub profile structure and contribute to open-source systems to bolster technical/practical skill sets.');
      recommendations.push('Join the student coding union chapter or sign up for computing events for peer collaborative experience.');
    } else if (student.department === 'Data Science') {
      recommendations.push('Construct Kaggle datasets as practical capstone exercises. Focus and research statistical modeling algorithms.');
    } else if (student.department === 'Business Administration') {
      recommendations.push('Engage in campus case study hackathons to test actual strategy methodologies under high-stress environments.');
    }

    // General fallback advice
    if (recommendations.length === 0) {
      recommendations.push('Continue maintaining the healthy balance of lecture hours, peer collaborations, and extracurricular portfolios.');
    }

    return {
      warnings,
      accomplishments,
      recommendations
    };
  }, [gpa, student.attendanceRate, student.courses, student.department, categorySummary]);

  // Spider/Radar Chart coordinates computations
  const radarPoints = useMemo(() => {
    const center = 100;
    const radius = 70;
    const skillsList = [
      { key: 'technical', label: 'Tech & Coding' },
      { key: 'theoretical', label: 'Theory & Math' },
      { key: 'practical', label: 'Labs & Projects' },
      { key: 'collaboration', label: 'Collaboration' },
      { key: 'professionalism', label: 'Professionalism' }
    ];

    const getCoord = (angle: number, value: number) => {
      const angleRad = (angle * Math.PI) / 180;
      const normalizedVal = value / 100; // 0 to 1
      const x = center + radius * normalizedVal * Math.sin(angleRad);
      const y = center - radius * normalizedVal * Math.cos(angleRad);
      return { x, y };
    };

    // Skills data coordinates
    const points = skillsList.map((skill, index) => {
      const angle = index * (360 / skillsList.length);
      const val = student.skills[skill.key as keyof typeof student.skills] || 50;
      const coords = getCoord(angle, val);
      return {
        ...coords,
        label: skill.label,
        val,
        angle
      };
    });

    const polygonPointsStr = points.map(p => `${p.x},${p.y}`).join(' ');

    // Outer radar grid lines
    const gridLevels = [25, 50, 75, 100].map(level => {
      return skillsList.map((_, index) => {
        const angle = index * (360 / skillsList.length);
        const coords = getCoord(angle, level);
        return `${coords.x},${coords.y}`;
      }).join(' ');
    });

    return {
      points,
      polygonPointsStr,
      gridLevels,
      skillsList
    };
  }, [student.skills]);

  return (
    <div id="student-detail-root" className="space-y-6">
      
      {/* Detail Header / Nav Bar */}
      <div id="detail-nav-header" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          id="back-to-directory"
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-500 hover:text-indigo-650 font-semibold text-xs cursor-pointer select-none transition-all mr-auto"
        >
          <ArrowLeft size={16} />
          <span>Back to Directory</span>
        </button>

        <div className="flex items-center space-x-2">
          {/* Degree Audit Cert button */}
          <button
            id="audit-cert-btn"
            onClick={() => setCertOverlay(true)}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-200/50 dark:border-indigo-900 rounded-xl text-indigo-700 dark:text-indigo-300 text-xs font-semibold select-none cursor-pointer transition-colors"
          >
            <GraduationCap size={14} />
            <span>Graduate Certification</span>
          </button>
        </div>
      </div>

      {/* Student Banner Widget card */}
      <div id="student-banner-card" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs relative overflow-hidden">
        
        {/* Abstract subtle visual background flare */}
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-indigo-50 dark:bg-slate-800/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6" style={{ contentVisibility: 'auto' }}>
          
          <div className="flex items-center space-x-4">
            <div id="detail-student-avatar" className="w-16 h-16 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-750 flex items-center justify-center text-3xl rounded-2xl shadow-xs">
              {student.avatar || '🎓'}
            </div>
            <div className="space-y-1">
              <h2 id="detail-student-name" className="text-xl font-extrabold text-slate-850 dark:text-white">
                {student.name}
              </h2>
              <div className="flex items-center flex-wrap gap-2 text-xs font-mono font-medium text-slate-400">
                <span className="bg-slate-50 dark:bg-slate-850 px-2 py-0.5 rounded text-[11px]">
                  Roll: {student.rollNumber}
                </span>
                <span>•</span>
                <span>Email: {student.email}</span>
                <span>•</span>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-sm font-semibold text-[10px] sm:hidden leading-none">
                  {student.enrollmentType}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="px-5 py-3 bg-slate-50 dark:bg-slate-950/30 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Major Track</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{student.department}</span>
            </div>
            
            <div className="px-5 py-3 bg-slate-50 dark:bg-slate-950/30 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col justify-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Classification</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-bold ${evaluation.bgColor} ${evaluation.color} w-fit mt-1`}>
                {evaluation.status}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Core Tracking Metrics Row grid */}
      <div id="core-tracking-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Cumulative GPA Card */}
        <div id="metric-cum-gpa" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Cumulative GPA</span>
            <span className="text-2xl font-extrabold text-slate-800 dark:text-white">{gpa.toFixed(2)}</span>
            <span className="text-xs text-slate-400 font-mono block">/ 4.0 Scale</span>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500 rounded-2xl">
            <TrendingUp size={20} />
          </div>
        </div>

        {/* Degree Progress Circular bar Card */}
        <div id="metric-credits-completion" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Graduation path</span>
            <span className="text-2xl font-extrabold text-slate-800 dark:text-white">{progressPercent}%</span>
            <span className="text-xs text-slate-400 font-mono block">
              {completedCredits} / 120 completed
            </span>
          </div>
          {/* Mini dynamic radial SVG progress circle */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90">
              <circle cx="24" cy="24" r="18" fill="none" strokeWidth="3" className="stroke-slate-100 dark:stroke-slate-800" />
              <circle cx="24" cy="24" r="18" fill="none" strokeWidth="3" className="stroke-indigo-500" strokeDasharray="113" strokeDashoffset={113 - (113 * progressPercent) / 100} />
            </svg>
            <span className="absolute text-[10px] font-bold text-slate-700 dark:text-slate-300 font-mono">{progressPercent}%</span>
          </div>
        </div>

        {/* Attendance Percentage Card */}
        <div id="metric-atnd-rate" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Class Presence</span>
            <span className={`text-2xl font-extrabold ${student.attendanceRate < 80 ? 'text-rose-600' : 'text-slate-800 dark:text-white'}`}>{student.attendanceRate}%</span>
            <span className="text-xs text-slate-400 font-mono block">
              {student.attendanceRate < 80 ? 'CRITICAL REQUIREMENT' : 'Eligible Active Status'}
            </span>
          </div>
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 rounded-2xl">
            <UserCheck size={20} />
          </div>
        </div>

        {/* Active Credits Card */}
        <div id="metric-active-credits" className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Current Hours</span>
            <span className="text-2xl font-extrabold text-slate-800 dark:text-white">{ipCredits} IP</span>
            <span className="text-xs text-slate-400 font-mono block">Credits in Progress</span>
          </div>
          <div className="p-3 bg-amber-50 dark:bg-amber-950/30 text-amber-500 rounded-2xl">
            <Calendar size={20} />
          </div>
        </div>

      </div>

      {/* Tabs Layout section */}
      <div id="tabs-section-container" className="space-y-4">
        
        {/* Nav Tabs links */}
        <div id="section-tabs-bar" className="flex border-b border-slate-100 dark:border-slate-800 overflow-x-auto gap-4">
          <button
            id="tab-grades"
            onClick={() => setActiveTab('grades')}
            className={`py-2 text-xs font-semibold whitespace-nowrap select-none cursor-pointer border-b-2 transition-all ${activeTab === 'grades' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            Academic Records & Grades
          </button>
          
          <button
            id="tab-skills"
            onClick={() => setActiveTab('skills')}
            className={`py-2 text-xs font-semibold whitespace-nowrap select-none cursor-pointer border-b-2 transition-all ${activeTab === 'skills' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            Skills Matrix Radar
          </button>

          <button
            id="tab-whatif"
            onClick={() => setActiveTab('whatif')}
            className={`py-2 text-xs font-semibold whitespace-nowrap select-none cursor-pointer border-b-2 transition-all ${activeTab === 'whatif' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            What-If GPA Planner
          </button>

          <button
            id="tab-advisor"
            onClick={() => setActiveTab('advisor')}
            className={`py-2 text-xs font-semibold whitespace-nowrap select-none cursor-pointer border-b-2 transition-all ${activeTab === 'advisor' ? 'text-indigo-600 border-indigo-600' : 'text-slate-400 border-transparent hover:text-slate-600 dark:hover:text-slate-350'}`}
          >
            Smart Counselor & Notes
          </button>
        </div>

        {/* Tab Content Panes widget */}
        <div id="tab-content-wrapper" className="pt-2">
          
          {/* Tab 1: Grades & Semesters expand block */}
          {activeTab === 'grades' && (
            <div id="grades-pane" className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Semester quick selecting panel */}
              <div id="sems-selection-panel" className="lg:col-span-1 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Expand Terms</span>
                <div id="semester-tabs-vertical" className="grid grid-cols-4 lg:grid-cols-1 gap-1">
                  {semestersList.map(sem => {
                    const semGpa = calculateSemesterGpa(student.courses, sem);
                    const isNewest = sem === student.currentSemester;
                    
                    return (
                      <button
                        id={`sem-btn-v-${sem}`}
                        key={sem}
                        onClick={() => {
                          setSelectedSemesterTab(sem);
                          setShowAddCourseForm(false);
                        }}
                        className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer select-none ${selectedSemesterTab === sem ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs' : 'bg-white dark:bg-slate-900 border-slate-150 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'}`}
                      >
                        <span className="text-xs font-bold block leading-none">Semester {sem}</span>
                        <div className="flex items-center justify-between w-full mt-2">
                          <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded leading-none ${selectedSemesterTab === sem ? 'bg-indigo-700 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                            {isNewest ? 'Active' : `GPA: ${semGpa > 0 ? semGpa.toFixed(2) : '--'}`}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Semester Course Table */}
              <div id="sems-courses-panel" className="lg:col-span-3 space-y-4">
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">Courses for Semester {selectedSemesterTab}</h3>
                    <p className="text-xs text-slate-400">View performance metrics and modify grade standing fields</p>
                  </div>
                  
                  <button
                    id="add-custom-course-trigger"
                    onClick={() => setShowAddCourseForm(!showAddCourseForm)}
                    className="flex items-center space-x-1 px-3 py-1.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Add Course</span>
                  </button>
                </div>

                {/* Inline Add Course Collapse Form */}
                <AnimatePresence>
                  {showAddCourseForm && (
                    <motion.form
                      id="course-add-dropdown-form"
                      onSubmit={handleAddCourse}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 bg-slate-50 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-850 rounded-xl grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                    >
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Code</label>
                        <input
                          id="new-course-code"
                          type="text"
                          required
                          placeholder="e.g. CS101"
                          value={newCourseCode}
                          onChange={(e) => setNewCourseCode(e.target.value)}
                          className="w-full text-xs py-1 px-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                      <div className="sm:col-span-4 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Course Name</label>
                        <input
                          id="new-course-name"
                          type="text"
                          required
                          placeholder="e.g. Intro to Architecture"
                          value={newCourseName}
                          onChange={(e) => setNewCourseName(e.target.value)}
                          className="w-full text-xs py-1 px-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                      </div>
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Credits</label>
                        <select
                          id="new-course-credits"
                          value={newCourseCredits}
                          onChange={(e) => setNewCourseCredits(Number(e.target.value))}
                          className="w-full text-xs py-1 px-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        >
                          {[1, 2, 3, 4, 5, 6].map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Grade</label>
                        <select
                          id="new-course-grade"
                          value={newCourseGrade}
                          onChange={(e) => setNewCourseGrade(e.target.value as GradeType)}
                          className="w-full text-xs py-1 px-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                        >
                          {['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F', 'IP'].map(gr => <option key={gr} value={gr}>{gr}</option>)}
                        </select>
                      </div>
                      <div className="sm:col-span-2 flex space-x-2">
                        <button
                          id="confirm-course-add"
                          type="submit"
                          className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-505 text-white text-xs font-semibold rounded-lg select-none cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Courses Listing Table grid */}
                <div id="courses-semester-table" className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900">
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    
                    {/* Table Header */}
                    <div className="grid grid-cols-12 gap-2 bg-slate-50 dark:bg-slate-950/30 px-4 py-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider font-mono">
                      <div className="col-span-3">Code</div>
                      <div className="col-span-4">Course Title</div>
                      <div className="col-span-2">Credits</div>
                      <div className="col-span-2">Grade</div>
                      <div className="col-span-1 text-center">Delete</div>
                    </div>

                    {/* Courses Rows mapping */}
                    {student.courses.filter(course => course.semester === selectedSemesterTab).length === 0 ? (
                      <div className="text-center py-12 text-xs text-slate-400">
                        No courses added for Semester {selectedSemesterTab} yet.
                      </div>
                    ) : (
                      student.courses
                        .filter(course => course.semester === selectedSemesterTab)
                        .map(course => (
                          <div
                            id={`course-row-${course.id}`}
                            key={course.id}
                            className="grid grid-cols-12 gap-2 px-4 py-3 items-center text-xs text-slate-750 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850/20 transition-all font-medium"
                          >
                            {/* Course Code */}
                            <div className="col-span-3 shrink-0">
                              <span className="font-mono bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded px-1.5 py-0.5 font-bold">
                                {course.code}
                              </span>
                            </div>

                            {/* Course Title */}
                            <div className="col-span-4 max-w-[150px] truncate">
                              <span className="font-semibold block truncate" title={course.name}>
                                {course.name}
                              </span>
                              <span className="text-[9px] text-slate-400 font-mono capitalize">{course.category} requirement</span>
                            </div>

                            {/* Credits */}
                            <div className="col-span-2 font-mono">
                              {course.credits} credit hours
                            </div>

                            {/* Dynamic Grade selection */}
                            <div className="col-span-2">
                              <select
                                id={`select-grade-${course.id}`}
                                value={course.grade}
                                onChange={(e) => handleGradeChange(course.id, e.target.value as GradeType)}
                                className={`py-1 px-1.5 font-bold font-mono text-xs rounded border transition-colors focus:ring-1 focus:ring-indigo-500 focus:outline-none dark:bg-slate-950/40 ${course.grade === 'IP' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:border-amber-900' : course.grade === 'F' ? 'bg-rose-50 text-rose-700 border-rose-200 dark:border-rose-900' : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:border-emerald-900'}`}
                              >
                                {['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F', 'IP'].map(g => (
                                  <option key={g} value={g}>{g}</option>
                                ))}
                              </select>
                            </div>

                            {/* Delete specific items */}
                            <div className="col-span-1 text-center">
                              <button
                                id={`del-c-${course.id}`}
                                onClick={() => handleDeleteCourse(course.id)}
                                className="p-1 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        ))
                    )}

                  </div>
                </div>

                {/* Grade mapping explanation legend */}
                <div className="bg-slate-50 dark:bg-slate-950/10 p-4 border border-slate-100 dark:border-slate-850 rounded-xl">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Grade Reference Mapping</span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] font-mono font-medium text-slate-500">
                    <span><b>A+ / A</b> (Excellent - 4.0)</span>
                    <span>•</span>
                    <span><b>B+</b> (Good - 3.5)</span>
                    <span>•</span>
                    <span><b>B</b> (Above Avg - 3.0)</span>
                    <span>•</span>
                    <span><b>C+ / C</b> (Passing - 2.5 / 2.0)</span>
                    <span>•</span>
                    <span><b>D</b> (Minimal - 1.0)</span>
                    <span>•</span>
                    <span><b>F</b> (Fail - 0.0)</span>
                    <span>•</span>
                    <span><b>IP</b> (In Progress)</span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Tab 2: Skills Evaluation Map Matrix and Custom SVG Radar */}
          {activeTab === 'skills' && (
            <div id="skills-pane" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Radar Graphical Representation */}
              <div id="skills-radar-card" className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-6 flex flex-col items-center justify-center space-y-4">
                <div className="text-center">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">Aesthetic Skills Portfolio</h4>
                  <p className="text-xs text-slate-400">Multi-factor mapping representation of scholastic traits</p>
                </div>

                {/* Radar SVG Visual Grid */}
                <div id="radar-web-svg-wrapper" className="relative w-full max-w-[220px] aspect-square">
                  <svg id="radar-svg" viewBox="0 0 200 200" className="w-full h-full overflow-visible">
                    {/* Grid Levels webs */}
                    {radarPoints.gridLevels.map((polyStr, idx) => (
                      <polygon
                        key={idx}
                        points={polyStr}
                        fill="none"
                        className="stroke-slate-100 dark:stroke-slate-800"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Angular Grid Lines radiating out */}
                    {radarPoints.points.map((pt, idx) => (
                      <line
                        key={idx}
                        x1="100"
                        y1="100"
                        x2={pt.x}
                        y2={pt.y}
                        className="stroke-slate-100 dark:stroke-slate-800"
                        strokeWidth="1"
                        strokeDasharray="2,2"
                      />
                    ))}

                    {/* The main performance evaluated polygon fill */}
                    <polygon
                      points={radarPoints.polygonPointsStr}
                      fill="rgba(99, 102, 241, 0.15)"
                      className="stroke-indigo-500"
                      strokeWidth="2.5"
                    />

                    {/* Points markers with dynamic tooltips */}
                    {radarPoints.points.map((pt, idx) => (
                      <g key={idx}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="4"
                          className="fill-indigo-600 stroke-white"
                          strokeWidth="1.5"
                        />
                        {/* Text labels outside boundaries */}
                        <text
                          x={pt.x + (pt.x === 100 ? 0 : pt.x > 100 ? 6 : -6)}
                          y={pt.y + (pt.y === 100 ? 0 : pt.y > 100 ? 6 : -6)}
                          textAnchor={pt.x === 100 ? 'middle' : pt.x > 100 ? 'start' : 'end'}
                          className="fill-slate-500 dark:fill-slate-400 font-mono font-medium"
                          fontSize="7"
                        >
                          {pt.label} ({pt.val}%)
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              {/* Adjustive Skills Controls */}
              <div id="skills-inputs-card" className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-6 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1">
                    <Sliders size={15} className="text-indigo-600" />
                    Modify Skill Vectors
                  </h4>
                  <p className="text-xs text-slate-400">Dynamic slider gauges tracking extracurricular metrics</p>
                </div>

                <div id="skills-sliders-list" className="space-y-4" style={{ contentVisibility: 'auto' }}>
                  {radarPoints.skillsList.map((skill) => {
                    const val = student.skills[skill.key as keyof typeof student.skills] || 50;
                    
                    return (
                      <div id={`skill-slider-${skill.key}`} key={skill.key} className="space-y-1">
                        <div className="flex justify-between items-center text-xs font-medium">
                          <span className="text-slate-700 dark:text-slate-300 font-semibold">{skill.label}</span>
                          <span className="font-mono bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded font-extrabold text-[10px]">
                            {val} / 100
                          </span>
                        </div>
                        <input
                          id={`input-slider-${skill.key}`}
                          type="range"
                          min="0"
                          max="100"
                          value={val}
                          onChange={(e) => handleSkillSliderChange(skill.key as keyof typeof student.skills, Number(e.target.value))}
                          className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="bg-slate-50 dark:bg-slate-950/20 p-3 rounded-2xl border border-slate-100 dark:border-slate-850 text-slate-500 text-[11px] leading-relaxed">
                  These weights feed counselor reviews and certification recommendations on GPA warnings, internship selections, or graduation planning.
                </div>
              </div>

            </div>
          )}

          {/* Tab 3: What-If GPA Planner simulator */}
          {activeTab === 'whatif' && (
            <div id="whatif-pane" className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Simulator Grade Selects */}
              <div id="sim-inputs-card" className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-6 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1">
                    <Sparkles size={15} className="text-indigo-600 animate-pulse" />
                    Simulated Grade Predictor
                  </h4>
                  <p className="text-xs text-slate-400">Forecast final cumulative GPA by inputting expected pending marks</p>
                </div>

                <div id="sim-courses-scroller" className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[290px] overflow-y-auto pr-1" style={{ contentVisibility: 'auto' }}>
                  {student.courses.filter(c => c.grade === 'IP').length === 0 ? (
                    <div className="text-center py-16 text-slate-400 text-xs">
                      No active 'In Progress' courses detected for forecasting.
                    </div>
                  ) : (
                    student.courses
                      .filter(c => c.grade === 'IP')
                      .map(c => {
                        const selectedSimVal = whatIfGrades[c.id] || 'IP';
                        
                        return (
                          <div id={`sim-row-${c.id}`} key={c.id} className="py-3 flex items-center justify-between">
                            <div>
                              <span className="font-mono bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[10px] px-1.5 py-0.5 rounded font-extrabold mr-2">
                                {c.code}
                              </span>
                              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{c.name}</span>
                              <span className="text-[10px] text-slate-400 block mt-0.5">{c.credits} credit hours • Term {c.semester}</span>
                            </div>

                            <select
                              id={`select-sim-${c.id}`}
                              value={selectedSimVal}
                              onChange={(e) => {
                                const val = e.target.value as GradeType;
                                setWhatIfGrades(prev => ({
                                  ...prev,
                                  [c.id]: val
                                }));
                              }}
                              className="py-1 px-1 text-xs font-mono font-bold rounded-lg border border-slate-200 dark:border-slate-800 dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            >
                              <option value="IP">IP (Pending)</option>
                              {['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F'].map(gr => (
                                <option key={gr} value={gr}>{gr}</option>
                              ))}
                            </select>
                          </div>
                        );
                      })
                  )}
                </div>
              </div>

              {/* Simulation metrics display card */}
              <div id="sim-gpa-results-card" className="bg-indigo-50/50 dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <h4 className="text-xs text-indigo-700 dark:text-indigo-400 font-extrabold uppercase tracking-widest">Projection Metrics</h4>
                  
                  {/* Forecast vs Status Row */}
                  <div className="space-y-3 pt-2">
                    <div className="flex justify-between items-end">
                      <span className="text-xs text-slate-500 font-medium">Current Cumulative GPA</span>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-300 font-mono">{gpa.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between items-end pb-3 border-b border-dashed border-indigo-150 dark:border-slate-800">
                      <span className="text-xs text-slate-500 font-medium">Forecasted Simulated GPA</span>
                      <span className="text-lg font-extrabold text-indigo-700 dark:text-indigo-400 font-mono">{simulatedGpa.toFixed(2)}</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Graduation projection</span>
                      <span className={`text-xs font-semibold ${simulatedGpa >= 3.8 ? 'text-emerald-600' : simulatedGpa >= 3.5 ? 'text-indigo-600' : simulatedGpa >= 2.0 ? 'text-blue-600' : 'text-rose-600'}`}>
                        {simulatedGpa >= 3.8 ? "Summa Cum Laude Status" : 
                         simulatedGpa >= 3.5 ? "Dean's Honor Roll Track" : 
                         simulatedGpa >= 2.0 ? "Satisfactory Progress Track" : 
                         "Academic Probation Risk"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-6 border-t border-indigo-150 dark:border-slate-800">
                  <p className="text-[10px] leading-relaxed text-slate-500">
                    *Calculation details: Simulated grades replace standard In Progress IP elements and compute simulated cumulative results across total credit weightings. Actual graduation thresholds require a minimal 2.0 cumulative GPA grade.
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* Tab 4: Smart Counselor Evaluation and Notes */}
          {activeTab === 'advisor' && (
            <div id="advisor-pane" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Intelligent Expert Generator evaluation advice board */}
              <div id="advisor-intelligent-eval" className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="text-indigo-600" size={18} />
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">Smart Evaluation Summary</h4>
                  </div>
                  <span className="text-[10px] bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-bold px-2.5 py-1 rounded-full font-mono">
                    Auto-compiled heuristics
                  </span>
                </div>

                {/* Heuristic segments */}
                <div id="advisor-heuristics" className="space-y-4 pt-1" style={{ contentVisibility: 'auto' }}>
                  
                  {/* Warnings Segment */}
                  {generatedCounselorReview.warnings.length > 0 && (
                    <div className="p-3 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900 rounded-xl space-y-2">
                      <span className="text-[10px] font-bold text-rose-700 uppercase flex items-center gap-1">
                        <AlertTriangle size={12} />
                        Performance Alerts
                      </span>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-rose-800 dark:text-rose-300 leading-relaxed font-sans">
                        {generatedCounselorReview.warnings.map((w, idx) => (
                          <li key={idx}>{w}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Accomplishments */}
                  {generatedCounselorReview.accomplishments.length > 0 && (
                    <div className="p-3 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 rounded-xl space-y-2">
                      <span className="text-[10px] font-bold text-emerald-700 uppercase flex items-center gap-1">
                        <Award size={12} />
                        Academic Achievements
                      </span>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed font-sans">
                        {generatedCounselorReview.accomplishments.map((a, idx) => (
                          <li key={idx}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Recommendations */}
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Recommended Advisor Actions</span>
                    <div className="grid grid-cols-1 gap-2">
                      {generatedCounselorReview.recommendations.map((r, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          <CheckCircle size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

              {/* Manual counselor log and Historic Notes */}
              <div id="advisor-counselor-notes shadow-xs" className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-6 space-y-4">
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">Counselor Evaluation Log</h4>
                  <p className="text-xs text-slate-400">Log internal administrative reviews and advising logs</p>
                </div>

                {/* Quick Add Note Form */}
                <form onSubmit={handleAddNote} className="space-y-3">
                  <textarea
                    id="new-note-textarea"
                    required
                    placeholder="Enter academic status review, recommendations or warning notices..."
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    rows={2}
                    className="w-full text-xs p-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/30 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
                  />
                  <div className="flex justify-between items-center">
                    <select
                      id="new-note-type-select"
                      value={newNoteType}
                      onChange={(e) => setNewNoteType(e.target.value as any)}
                      className="py-1 px-1.5 text-[11px] bg-slate-50 dark:bg-slate-850 rounded-lg text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 focus:outline-none"
                    >
                      <option value="general">General Label</option>
                      <option value="academic">Academic Log</option>
                      <option value="achievement">Achievement Record</option>
                      <option value="warning">Critical Warning</option>
                    </select>
                    <button
                      id="submit-new-note"
                      type="submit"
                      className="flex items-center space-x-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-505 text-white text-xs font-semibold rounded-xl cursor-pointer select-none shadow-xs"
                    >
                      <Send size={11} />
                      <span>Post Log</span>
                    </button>
                  </div>
                </form>

                {/* Historic Notes list */}
                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Advisory History ({student.advisorNotes.length})</span>
                  <div id="advisor-history-logs" className="space-y-3 max-h-[190px] overflow-y-auto pr-1" style={{ contentVisibility: 'auto' }}>
                    {student.advisorNotes.length === 0 ? (
                      <p className="text-center py-6 text-xs text-slate-400">No advisory logs registered for this student.</p>
                    ) : (
                      student.advisorNotes.map((note) => (
                        <div
                          id={`historic-note-${note.id}`}
                          key={note.id}
                          className="p-3 bg-slate-50 dark:bg-slate-950/30 border border-slate-100 dark:border-slate-850/60 rounded-xl text-xs space-y-1.5"
                        >
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span className="font-semibold font-mono">{note.date}</span>
                            <span className="bg-slate-100 dark:bg-slate-800 rounded-sm px-1.5 py-0.5 font-bold uppercase text-[8px]">
                              {note.type}
                            </span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed leading-sans">{note.note}</p>
                          <p className="text-[10px] text-indigo-500 font-semibold font-sans">- {note.author}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>
      </div>

      {/* Graduation Certificate Download Simulated Overlay */}
      <AnimatePresence>
        {certOverlay && (
          <div id="cert-print-overlay" className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div
              id="cert-card-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-950/90 border-2 border-indigo-200 dark:border-indigo-900 rounded-2xl p-6 md:p-10 w-full max-w-2xl shadow-2xl relative text-center"
            >
              <div className="absolute top-4 right-4 print:hidden">
                <button
                  id="close-cert-overlay"
                  onClick={() => setCertOverlay(false)}
                  className="p-1 px-2 cursor-pointer bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-lg text-xs font-semibold"
                >
                  Close View
                </button>
              </div>

              {/* Certificate content body */}
              <div id="printable-certificate" className="border-4 border-double border-indigo-150 p-6 md:p-8 space-y-6 flex flex-col items-center">
                
                <div className="flex flex-col items-center space-y-2">
                  <GraduationCap size={44} className="text-indigo-600" />
                  <span className="text-[11px] tracking-[0.2em] font-extrabold uppercase text-slate-400 font-mono">Official Academic Registry Certificate</span>
                  <h2 className="text-xl md:text-2xl font-serif text-slate-800 dark:text-slate-100 font-bold">DEGREE PROGRESS CERTIFICATE</h2>
                </div>

                <div className="space-y-4">
                  <p className="text-xs italic text-slate-500 max-w-md">
                    This certifies that the academic records of the college board have been verified in compliance with curriculum graduation constraints.
                  </p>

                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Adhered Student</span>
                    <h3 className="text-lg font-bold text-indigo-600">{student.name}</h3>
                    <code className="text-xs font-mono text-slate-400">{student.rollNumber}</code>
                  </div>

                  <div className="space-y-1 max-w-lg">
                    <p className="text-xs leading-relaxed text-slate-600 font-sans">
                      Having completed <b>{completedCredits} credit hours</b> in the <b>{student.department} Department</b>, with a Cumulative Grade Point Average of <b>{gpa.toFixed(2)} / 4.00 Scale</b>.
                    </p>
                  </div>
                </div>

                {/* Sub signatures lines */}
                <div id="cert-signages" className="grid grid-cols-2 gap-10 pt-6 w-full max-w-sm">
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-1.5 flex flex-col items-center text-center">
                    <span className="font-serif italic text-xs text-slate-600 block leading-none">Alan Turing</span>
                    <span className="text-[9px] uppercase tracking-widest text-slate-400 mt-1 block font-semibold leading-none">Dean of College</span>
                  </div>
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-1.5 flex flex-col items-center text-center">
                    <span className="font-serif italic text-xs text-slate-600 block leading-none">Admin Counselor</span>
                    <span className="text-[9px] uppercase tracking-widest text-slate-400 mt-1 block font-semibold leading-none">College Registrar</span>
                  </div>
                </div>

                {/* Stamp */}
                <div className="pt-2">
                  <span className="bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400 border border-indigo-150 rounded px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider block">
                    Progress standing: {evaluation.status}
                  </span>
                </div>
              </div>

              {/* simulated print actions */}
              <div id="cert-actions-line" className="mt-6 flex items-center justify-center space-x-2 print:hidden">
                <button
                  id="trigger-print"
                  onClick={() => window.print()}
                  className="flex items-center space-x-1 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold select-none cursor-pointer hover:bg-indigo-505 shadow-xs"
                >
                  <Download size={13} />
                  <span>Download / Print PDF</span>
                </button>
                <button
                  id="close-cert-overlay-footer"
                  onClick={() => setCertOverlay(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold select-none cursor-pointer hover:bg-slate-50 text-slate-600"
                >
                  Cancel
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
