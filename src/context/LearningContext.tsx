import React, { createContext, useContext, useEffect, useState } from 'react';
import { ModuleId } from '../types/course';

export interface LearningState {
  theme: 'light' | 'dark';
  completedSections: Record<string, boolean>;
  solvedSubQuestions: Record<string, { answer: string; correct: boolean }>;
  moduleNotes: Record<string, string>;
  flashcardStatus: Record<string, 'mastered' | 'review'>;
  quizBestScores: Record<string, { score: number; total: number; date: string }>;
  lastVisitedModule: ModuleId;
}

const STORAGE_KEY = 'hcmut_ml_zero_to_hero_v1';

const defaultState: LearningState = {
  theme: 'light',
  completedSections: {},
  solvedSubQuestions: {},
  moduleNotes: {},
  flashcardStatus: {},
  quizBestScores: {},
  lastVisitedModule: 'm00',
};

interface LearningContextValue {
  state: LearningState;
  toggleTheme: () => void;
  toggleSectionComplete: (sectionKey: string) => void;
  recordSubQuestionResult: (subId: string, answer: string, correct: boolean) => void;
  setModuleNote: (moduleId: ModuleId, note: string) => void;
  setFlashcardStatus: (cardId: string, status: 'mastered' | 'review') => void;
  recordQuizScore: (key: string, score: number, total: number) => void;
  setLastVisitedModule: (moduleId: ModuleId) => void;
  exportProgressJson: () => string;
  importProgressJson: (jsonStr: string) => boolean;
  resetProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LearningState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultState, ...JSON.parse(saved) };
      }
    } catch {
      // ignore parse errors
    }
    return defaultState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const toggleSectionComplete = (sectionKey: string) => {
    setState((prev) => ({
      ...prev,
      completedSections: {
        ...prev.completedSections,
        [sectionKey]: !prev.completedSections[sectionKey],
      },
    }));
  };

  const recordSubQuestionResult = (subId: string, answer: string, correct: boolean) => {
    setState((prev) => ({
      ...prev,
      solvedSubQuestions: {
        ...prev.solvedSubQuestions,
        [subId]: { answer, correct },
      },
    }));
  };

  const setModuleNote = (moduleId: ModuleId, note: string) => {
    setState((prev) => ({
      ...prev,
      moduleNotes: { ...prev.moduleNotes, [moduleId]: note },
    }));
  };

  const setFlashcardStatus = (cardId: string, status: 'mastered' | 'review') => {
    setState((prev) => ({
      ...prev,
      flashcardStatus: { ...prev.flashcardStatus, [cardId]: status },
    }));
  };

  const recordQuizScore = (key: string, score: number, total: number) => {
    setState((prev) => {
      const existing = prev.quizBestScores[key];
      const shouldUpdate = !existing || score / total >= existing.score / existing.total;
      if (!shouldUpdate) return prev;
      return {
        ...prev,
        quizBestScores: {
          ...prev.quizBestScores,
          [key]: { score, total, date: new Date().toISOString() },
        },
      };
    });
  };

  const setLastVisitedModule = (moduleId: ModuleId) => {
    setState((prev) =>
      prev.lastVisitedModule === moduleId ? prev : { ...prev, lastVisitedModule: moduleId }
    );
  };

  const exportProgressJson = () => JSON.stringify(state, null, 2);

  const importProgressJson = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (typeof parsed !== 'object' || parsed === null) return false;
      setState({ ...defaultState, ...parsed });
      return true;
    } catch {
      return false;
    }
  };

  const resetProgress = () => {
    setState({ ...defaultState, theme: state.theme });
  };

  return (
    <LearningContext.Provider
      value={{
        state,
        toggleTheme,
        toggleSectionComplete,
        recordSubQuestionResult,
        setModuleNote,
        setFlashcardStatus,
        recordQuizScore,
        setLastVisitedModule,
        exportProgressJson,
        importProgressJson,
        resetProgress,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used inside LearningProvider');
  return ctx;
}
