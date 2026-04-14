import React, { useState } from 'react';
import { Lesson } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Play, Check, MessageSquare } from 'lucide-react';
import { askTutor } from '../services/geminiService';
import { ScrollArea } from '@/components/ui/scroll-area';

import { Simulator } from './Simulator';

import { cn } from '@/lib/utils';

interface ModuleContentProps {
  lesson: Lesson;
  onComplete: (lessonId: string) => void;
}

export function ModuleContent({ lesson, onComplete }: ModuleContentProps) {
  const [tutorOpen, setTutorOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSimulator, setShowSimulator] = useState(false);

  const handleAskTutor = async () => {
    if (!question.trim()) return;
    setLoading(true);
    const res = await askTutor(question, `Current Lesson: ${lesson.title}. Content: ${lesson.content}`);
    setAnswer(res);
    setLoading(false);
  };

  return (
    <div className="flex-1 h-screen flex flex-col bg-brand-bg overflow-hidden">
      <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="uppercase text-[10px] tracking-widest font-bold">
            {lesson.type}
          </Badge>
          <h2 className="text-lg font-bold">{lesson.title}</h2>
        </div>
        <Button 
          onClick={() => onComplete(lesson.id)}
          className="bg-brand-primary hover:bg-black text-white gap-2"
        >
          Complete Lesson <Check className="w-4 h-4" />
        </Button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <ScrollArea className="flex-1 p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              <div className="prose prose-slate max-w-none">
                <div className="whitespace-pre-wrap text-gray-700 leading-relaxed text-lg">
                  {lesson.content}
                </div>
              </div>

              {lesson.type === 'code' && lesson.codeSnippet && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Code Reference</h3>
                  <div className="bg-brand-primary rounded-lg p-6 overflow-x-auto shadow-xl">
                    <pre className="text-blue-300 font-mono text-sm leading-relaxed">
                      <code>{lesson.codeSnippet}</code>
                    </pre>
                  </div>
                </div>
              )}

              {lesson.type === 'interactive' && (
                <div className="space-y-8">
                  {!showSimulator ? (
                    <div className="p-8 bg-blue-50 border border-blue-100 rounded-2xl flex flex-col items-center text-center space-y-4">
                      <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-200">
                        <Play className="w-8 h-8 ml-1" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-blue-900">Interactive Simulation</h3>
                        <p className="text-blue-700">Launch the simulator to test this concept in a virtual environment.</p>
                      </div>
                      <Button onClick={() => setShowSimulator(true)} className="bg-blue-600 hover:bg-blue-700">Launch VHAL Simulator</Button>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">AAOS Virtual Environment</h3>
                        <Button variant="ghost" size="sm" onClick={() => setShowSimulator(false)}>Close Simulator</Button>
                      </div>
                      <Simulator />
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </ScrollArea>

        {/* AI Tutor Sidebar */}
        <div className={cn(
          "border-l border-gray-200 bg-white transition-all duration-300 flex flex-col",
          tutorOpen ? "w-96" : "w-12"
        )}>
          {!tutorOpen ? (
            <button 
              onClick={() => setTutorOpen(true)}
              className="flex-1 flex flex-col items-center py-8 gap-4 hover:bg-gray-50"
            >
              <MessageSquare className="w-5 h-5 text-gray-400" />
              <span className="vertical-text text-[10px] font-bold uppercase tracking-widest text-gray-400">AI Tutor</span>
            </button>
          ) : (
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="font-bold flex items-center gap-2">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-[10px] text-white italic">AI</div>
                  Gemini Tutor
                </h3>
                <Button variant="ghost" size="sm" onClick={() => setTutorOpen(false)}>Close</Button>
              </div>
              
              <ScrollArea className="flex-1 p-4">
                {answer ? (
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-900 leading-relaxed">
                      {answer}
                    </div>
                    <Button variant="outline" size="sm" onClick={() => {setAnswer(''); setQuestion('');}}>Ask another question</Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-xs text-gray-500">Ask me anything about {lesson.title} or AAOS development in general.</p>
                    <textarea
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder="e.g., How does VHAL handle property updates?"
                      className="w-full h-32 p-3 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    />
                    <Button 
                      onClick={handleAskTutor} 
                      disabled={loading || !question.trim()}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      {loading ? "Thinking..." : "Ask Tutor"}
                    </Button>
                  </div>
                )}
              </ScrollArea>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
