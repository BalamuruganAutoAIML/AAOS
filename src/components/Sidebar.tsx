import React from 'react';
import { MODULES } from '../constants/modules';
import { Module, UserProgress } from '../types';
import { CheckCircle2, Circle, BookOpen, Cpu, Code, Layout } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

interface SidebarProps {
  progress: UserProgress;
  onSelectLesson: (moduleId: string, lessonId: string) => void;
}

const getIcon = (moduleId: string) => {
  switch (moduleId) {
    case 'intro': return <BookOpen className="w-4 h-4" />;
    case 'vhal': return <Cpu className="w-4 h-4" />;
    case 'car-app-library': return <Code className="w-4 h-4" />;
    default: return <Layout className="w-4 h-4" />;
  }
};

export function Sidebar({ progress, onSelectLesson }: SidebarProps) {
  return (
    <div className="w-80 border-r border-gray-200 bg-white h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-primary text-white rounded flex items-center justify-center font-display">A</div>
          AutoDroid Academy
        </h1>
        <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-medium">Automotive Dev Training</p>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {MODULES.map((module) => (
            <div key={module.id} className="space-y-2">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                  {getIcon(module.id)}
                  {module.title}
                </h3>
                <Badge variant="outline" className="text-[10px] h-4 px-1">
                  {module.lessons.length} Lessons
                </Badge>
              </div>
              
              <div className="space-y-1">
                {module.lessons.map((lesson) => {
                  const isCompleted = progress.completedLessons.includes(lesson.id);
                  const isActive = progress.currentLessonId === lesson.id;
                  
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => onSelectLesson(module.id, lesson.id)}
                      className={cn(
                        "w-full text-left px-3 py-2 rounded-md text-sm transition-all flex items-center gap-3",
                        isActive 
                          ? "bg-brand-primary text-white shadow-sm" 
                          : "text-gray-600 hover:bg-gray-100"
                      )}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className={cn("w-4 h-4", isActive ? "text-white" : "text-green-500")} />
                      ) : (
                        <Circle className={cn("w-4 h-4", isActive ? "text-white" : "text-gray-300")} />
                      )}
                      <span className="truncate">{lesson.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold">JD</div>
          <div>
            <p className="text-sm font-bold">Junior Developer</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-tight">Lvl 1 • 120 XP</p>
          </div>
        </div>
      </div>
    </div>
  );
}
