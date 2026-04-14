import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ModuleContent } from './components/ModuleContent';
import { MODULES } from './constants/modules';
import { UserProgress } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Car, Settings, HelpCircle, Bell } from 'lucide-react';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>({
    completedLessons: [],
    currentModuleId: MODULES[0].id,
    currentLessonId: MODULES[0].lessons[0].id,
  });

  const currentModule = MODULES.find(m => m.id === progress.currentModuleId) || MODULES[0];
  const currentLesson = currentModule.lessons.find(l => l.id === progress.currentLessonId) || currentModule.lessons[0];

  const handleSelectLesson = (moduleId: string, lessonId: string) => {
    setProgress(prev => ({
      ...prev,
      currentModuleId: moduleId,
      currentLessonId: lessonId,
    }));
  };

  const handleCompleteLesson = (lessonId: string) => {
    setProgress(prev => {
      const newCompleted = prev.completedLessons.includes(lessonId) 
        ? prev.completedLessons 
        : [...prev.completedLessons, lessonId];
      
      // Find next lesson
      const currentMod = MODULES.find(m => m.id === prev.currentModuleId)!;
      const currentIdx = currentMod.lessons.findIndex(l => l.id === lessonId);
      
      if (currentIdx < currentMod.lessons.length - 1) {
        return {
          ...prev,
          completedLessons: newCompleted,
          currentLessonId: currentMod.lessons[currentIdx + 1].id
        };
      } else {
        // Find next module
        const modIdx = MODULES.findIndex(m => m.id === prev.currentModuleId);
        if (modIdx < MODULES.length - 1) {
          return {
            ...prev,
            completedLessons: newCompleted,
            currentModuleId: MODULES[modIdx + 1].id,
            currentLessonId: MODULES[modIdx + 1].lessons[0].id
          };
        }
      }
      
      return { ...prev, completedLessons: newCompleted };
    });
  };

  return (
    <div className="flex h-screen bg-white text-brand-primary overflow-hidden">
      <Sidebar 
        progress={progress} 
        onSelectLesson={handleSelectLesson} 
      />
      
      <main className="flex-1 flex flex-col relative">
        {/* Top Navigation Bar */}
        <nav className="h-16 border-b border-gray-100 flex items-center justify-between px-8 bg-white/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
              <span>Academy</span>
              <span className="text-gray-300">/</span>
              <span className="text-brand-primary font-bold">{currentModule.title}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-brand-primary transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-brand-primary transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <div className="h-8 w-px bg-gray-100 mx-2" />
            <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
              <Car className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-blue-700">Simulator Ready</span>
            </div>
          </div>
        </nav>

        <ModuleContent 
          lesson={currentLesson} 
          onComplete={handleCompleteLesson} 
        />
      </main>
    </div>
  );
}
