import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LearningProvider } from './context/LearningContext';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ModulePage } from './pages/ModulePage';
import { PracticeGeneratorPage } from './pages/PracticeGeneratorPage';
import { QuizExamPage } from './pages/QuizExamPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { CheatSheetPage } from './pages/CheatSheetPage';

export function App() {
  return (
    <LearningProvider>
      <HashRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/module/:moduleId" element={<ModulePage />} />
            <Route path="/generator" element={<PracticeGeneratorPage />} />
            <Route path="/quiz" element={<QuizExamPage />} />
            <Route path="/flashcards" element={<FlashcardsPage />} />
            <Route path="/cheatsheet" element={<CheatSheetPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </HashRouter>
    </LearningProvider>
  );
}

export default App;
