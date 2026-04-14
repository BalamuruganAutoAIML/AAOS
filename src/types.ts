export interface Lesson {
  id: string;
  title: string;
  content: string;
  type: 'theory' | 'code' | 'interactive';
  codeSnippet?: string;
  interactiveType?: 'vhal' | 'hmi' | 'manifest';
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface UserProgress {
  completedLessons: string[];
  currentModuleId: string;
  currentLessonId: string;
}
