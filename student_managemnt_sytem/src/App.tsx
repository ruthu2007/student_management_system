/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Student } from './types';
import { INITIAL_STUDENTS } from './data/initialData';
import DashboardStats from './components/DashboardStats';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import AddStudentModal from './components/AddStudentModal';
import { GraduationCap, LayoutDashboard, Database, RotateCcw, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const STORAGE_KEY = 'college_student_management_v2';

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<'dashboard' | 'directory'>('dashboard');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Initialize state from local storage or mock dataset
  useEffect(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        setStudents(JSON.parse(cached));
      } else {
        setStudents(INITIAL_STUDENTS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
      }
    } catch (e) {
      console.error('Failed to parse cached college student records, recovering with initial state.', e);
      setStudents(INITIAL_STUDENTS);
    } finally {
      setIsInitialLoad(false);
    }
  }, []);

  // Sync state changes to local storage
  const saveStudents = (updatedList: Student[]) => {
    setStudents(updatedList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    } catch (e) {
      console.error('Failed to write updated college student list to storage bucket', e);
    }
  };

  // Onboard new student
  const handleAddStudent = (newStudent: Student) => {
    const updated = [newStudent, ...students];
    saveStudents(updated);
    setIsAddModalOpen(false);
    // Automatically select the newly created student to review their course templates
    setSelectedStudentId(newStudent.id);
  };

  // Update specific student (grades, skills, etc.)
  const handleUpdateStudent = (updatedStudent: Student) => {
    const updatedList = students.map(s => s.id === updatedStudent.id ? updatedStudent : s);
    saveStudents(updatedList);
  };

  // Reset database back to factory mock dataset
  const handleResetDatabase = () => {
    if (window.confirm('Are you sure you want to restore the registry back to initial sample students? All customized edits will be discarded.')) {
      setStudents(INITIAL_STUDENTS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
      setSelectedStudentId(null);
      setActiveView('dashboard');
    }
  };

  // Find currently active student
  const activeStudent = students.find(s => s.id === selectedStudentId);

  // Quick select student callback from dashboard list
  const handleSelectStudent = (id: string) => {
    setSelectedStudentId(id);
    setActiveView('directory'); // Swiches view to directory for drill down
  };

  if (isInitialLoad) {
    return (
      <div id="full-screen-loader" className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center space-y-3">
        <GraduationCap className="animate-bounce text-indigo-600" size={40} />
        <span className="text-xs font-semibold font-mono text-slate-400">Loading Academic Databases...</span>
      </div>
    );
  }

  return (
    <div id="app-root" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col">
      
      {/* Top Banner Navigation Header */}
      <header id="app-header-nav" className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-850 px-4 py-3 md:px-6 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <div className="flex items-center space-x-2.5">
            <div id="app-logo-box" className="p-2 bg-indigo-55 bg-indigo-600 text-white rounded-xl shadow-xs">
              <GraduationCap size={20} />
            </div>
            <div>
              <h1 id="app-title-text" className="text-sm font-bold text-slate-900 dark:text-white leading-none">
                Student Management System
              </h1>
              <span className="text-[10px] text-slate-400 font-medium font-sans mt-0.5 block">Academic Progress & Grade Registrar</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* View Switchers */}
            <div id="navigation-tabs" className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                id="view-toggle-dashboard"
                onClick={() => {
                  setActiveView('dashboard');
                  setSelectedStudentId(null);
                }}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold select-none cursor-pointer transition-all ${activeView === 'dashboard' && !selectedStudentId ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <LayoutDashboard size={13} />
                <span className="hidden sm:inline">Overview</span>
              </button>

              <button
                id="view-toggle-directory"
                onClick={() => {
                  setActiveView('directory');
                }}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold select-none cursor-pointer transition-all ${activeView === 'directory' || selectedStudentId ? 'bg-white dark:bg-slate-900 text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <Database size={13} />
                <span className="className=hidden sm:inline">Students</span>
              </button>
            </div>

            {/* Reset registry utility */}
            <button
              id="reset-database-btn"
              onClick={handleResetDatabase}
              title="Reset records database to initial values"
              className="p-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-slate-400 hover:text-rose-500 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
            </button>
          </div>

        </div>
      </header>

      {/* Main Main Stage layout */}
      <main id="app-main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 md:px-6 relative">
        <AnimatePresence mode="wait">
          
          {/* Subview Choice 1: Individual Student Details sheet */}
          {selectedStudentId && activeStudent ? (
            <motion.div
              id="subview-detail-wrapper"
              key="detail-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <StudentDetail
                student={activeStudent}
                onBack={() => setSelectedStudentId(null)}
                onUpdateStudent={handleUpdateStudent}
              />
            </motion.div>
          ) : activeView === 'dashboard' ? (
            /* Subview Choice 2: General Analytics Dashboard */
            <motion.div
              id="subview-dashboard-wrapper"
              key="dashboard-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DashboardStats
                students={students}
                onSelectStudent={handleSelectStudent}
              />
            </motion.div>
          ) : (
            /* Subview Choice 3: Students Search Matrix Catalog Directory */
            <motion.div
              id="subview-directory-wrapper"
              key="directory-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <StudentList
                students={students}
                onSelectStudent={(id) => setSelectedStudentId(id)}
                onOpenAddStudent={() => setIsAddModalOpen(true)}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer layout */}
      <footer id="app-footer" className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 font-mono gap-2">
          <span>Student Management System © 2026. Academic Registry Division.</span>
          <div className="flex items-center space-x-1.5 font-medium">
            <Award size={12} className="text-indigo-505" />
            <span>Local Database Storage synchronized</span>
          </div>
        </div>
      </footer>

      {/* Admittance Modal Overlay popup */}
      <AnimatePresence>
        {isAddModalOpen && (
          <AddStudentModal
            onClose={() => setIsAddModalOpen(false)}
            onAddStudent={handleAddStudent}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
