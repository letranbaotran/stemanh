import React, { useState, useEffect, useCallback } from 'react';
import {
  Home, GraduationCap, BookOpen, CheckSquare, Dumbbell, Zap,
  Sparkles, BarChart3, Target, HelpCircle, Gamepad2, Menu, X
} from 'lucide-react';
import { api } from './services/api';

import HomePage from './pages/HomePage';
import StudyPage from './pages/StudyPage';
import VocabularyPage from './pages/VocabularyPage';
import GrammarPage from './pages/GrammarPage';
import ExercisesPage from './pages/ExercisesPage';
import QuickTestPage from './pages/QuickTestPage';
import AiAssistantPage from './pages/AiAssistantPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SmartReviewPage from './pages/SmartReviewPage';
import HowToUsePage from './pages/HowToUsePage';
import GamesHubPage from './pages/GamesHubPage';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'study', label: 'Study', icon: GraduationCap },
  { id: 'vocabulary', label: 'Vocabulary', icon: BookOpen },
  { id: 'grammar', label: 'Grammar', icon: CheckSquare },
  { id: 'exercises', label: 'Exercises', icon: Dumbbell },
  { id: 'quick-test', label: 'Quick Test', icon: Zap },
  { id: 'games', label: 'Games', icon: Gamepad2 },
  { id: 'ai-assistant', label: 'AI Assistant', icon: Sparkles },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'smart-review', label: 'Smart Review', icon: Target },
  { id: 'how-to-use', label: 'How To Use', icon: HelpCircle }
];

export default function App() {
  const [page, setPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appState, setAppState] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [lookupWordIntent, setLookupWordIntent] = useState('');
  const [aiPrefill, setAiPrefill] = useState(null);

  const refreshState = useCallback(async () => {
    try {
      const [st, an] = await Promise.all([api.getState(), api.getAnalytics()]);
      setAppState(st);
      setAnalytics(an);
    } catch (err) {
      console.error('Failed to sync backend state:', err);
    }
  }, []);

  useEffect(() => {
    refreshState();
  }, [refreshState]);

  const handleNavigate = (targetPage) => {
    setPage(targetPage);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLookupFromHome = (word) => {
    setLookupWordIntent(word);
    handleNavigate('vocabulary');
  };

  const handleAskAi = (payload) => {
    setAiPrefill({ ...payload, _ts: Date.now() });
    handleNavigate('ai-assistant');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand" onClick={() => handleNavigate('home')}>
            <div className="brand-badge" aria-hidden="true">🐱</div>
            <div>
              <span className="brand-title">STEM ENGLISH</span>
              <span className="brand-sub">✨ Kitty Study Buddy</span>
            </div>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            <span>Menu</span>
          </button>

          <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-btn ${page === item.id ? 'active' : ''}`}
                  onClick={() => handleNavigate(item.id)}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main key={page} className="container" style={{ flex: 1 }}>
        {page === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onLookupWord={handleLookupFromHome}
            analytics={analytics}
            appState={appState}
          />
        )}
        {page === 'study' && (
          <StudyPage
            appState={appState}
            onRefreshState={refreshState}
            onAskAi={handleAskAi}
          />
        )}
        {page === 'vocabulary' && (
          <VocabularyPage
            initialWord={lookupWordIntent}
            appState={appState}
            onRefreshState={refreshState}
            onAskAi={handleAskAi}
          />
        )}
        {page === 'grammar' && (
          <GrammarPage
            onRefreshState={refreshState}
            onAskAi={handleAskAi}
          />
        )}
        {page === 'exercises' && (
          <ExercisesPage
            onRefreshState={refreshState}
            onAskAi={handleAskAi}
          />
        )}
        {page === 'quick-test' && (
          <QuickTestPage
            appState={appState}
            onRefreshState={refreshState}
            onAskAi={handleAskAi}
          />
        )}
        {page === 'ai-assistant' && <AiAssistantPage prefill={aiPrefill} />}
        {page === 'analytics' && (
          <AnalyticsPage
            analytics={analytics}
            appState={appState}
            onRefreshState={refreshState}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'smart-review' && (
          <SmartReviewPage
            analytics={analytics}
            onRefreshState={refreshState}
            onNavigate={handleNavigate}
            onAskAi={handleAskAi}
          />
        )}
        {page === 'games' && (
          <GamesHubPage
            analytics={analytics}
            onRefreshState={refreshState}
            onNavigate={handleNavigate}
            onAskAi={handleAskAi}
          />
        )}
        {page === 'how-to-use' && <HowToUsePage />}
      </main>

      <footer style={{ borderTop: '1.5px solid #e0f2fe', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', padding: '1rem 1.25rem', textAlign: 'center', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
        <span style={{ fontWeight: 700, color: '#2563eb' }}>🐱 STEM ENGLISH</span> • Smart English Learning &amp; Intelligent Educational Platform • Dự án STEM / KHKT THPT
      </footer>
    </div>
  );
}

