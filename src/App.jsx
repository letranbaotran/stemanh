import React, { useState, useEffect, useCallback } from 'react';
import {
  Home, GraduationCap, Target, Gamepad2, Layers, Menu, X,
  BarChart3, Sparkles, CircleHelp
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
  { id: 'study-hub', label: 'Học tập', icon: GraduationCap },
  { id: 'games', label: 'Game', icon: Gamepad2 },
  { id: 'skills-hub', label: '3 kỹ năng', icon: Layers },
  { id: 'smart-review', label: 'Smart Review', icon: Target },
  { id: 'analytics', label: 'Phân tích', icon: BarChart3 },
  { id: 'ai-assistant', label: 'AI Assistant', icon: Sparkles },
  { id: 'how-to-use', label: 'Hướng dẫn', icon: CircleHelp }
];

const STUDY_SUBPAGES = new Set(['study', 'vocabulary', 'grammar', 'exercises', 'quick-test']);

export default function App() {
  const [page, setPage] = useState('home');
  const [homeView, setHomeView] = useState('root'); // 'root' | 'study-menu' | 'skills-menu'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appState, setAppState] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [lookupWordIntent, setLookupWordIntent] = useState('');
  const [studyTrackIntent, setStudyTrackIntent] = useState('basic');
  const [gamesModeIntent, setGamesModeIntent] = useState(null);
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

  const handleNavigate = (targetPage, options = {}) => {
    if (targetPage === 'study-hub') {
      setPage('home');
      setHomeView('study-menu');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetPage === 'skills-hub') {
      setPage('home');
      setHomeView('skills-menu');
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetPage === 'home') {
      setHomeView(options.homeView || 'root');
    }
    if (options.studyTrack) {
      setStudyTrackIntent(options.studyTrack);
    }
    if (options.gamesMode !== undefined) {
      setGamesModeIntent(options.gamesMode);
    } else if (targetPage === 'games') {
      setGamesModeIntent(null);
    }
    setPage(targetPage);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isNavItemActive = (itemId) => {
    if (itemId === 'home') return page === 'home' && homeView === 'root';
    if (itemId === 'study-hub') return (page === 'home' && homeView === 'study-menu') || STUDY_SUBPAGES.has(page);
    if (itemId === 'skills-hub') return page === 'home' && homeView === 'skills-menu';
    if (itemId === 'smart-review') return page === 'smart-review';
    return page === itemId;
  };

  const handleLookupFromHome = (word) => {
    setLookupWordIntent(word);
    handleNavigate('vocabulary');
  };

  const handleAskAi = (payload) => {
    setAiPrefill({ ...payload, _ts: Date.now() });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button type="button" className="brand" onClick={() => handleNavigate('home')} aria-label="STEM English - Trang chủ">
            <div className="brand-badge" aria-hidden="true">🐱</div>
            <div>
              <span className="brand-title">STEM ENGLISH</span>
              <span className="brand-sub">✨ Kitty Study Buddy</span>
            </div>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            <span>{mobileMenuOpen ? 'Đóng' : 'Danh mục'}</span>
          </button>

          <nav id="primary-navigation" aria-label="Điều hướng chính" className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isNavItemActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-btn ${active ? 'active' : ''}`}
                  onClick={() => handleNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main key={page} className="container">
        {page === 'home' && (
          <HomePage
            view={homeView}
            onChangeView={setHomeView}
            onNavigate={handleNavigate}
            onLookupWord={handleLookupFromHome}
            onAskAi={handleAskAi}
            onRefreshState={refreshState}
            analytics={analytics}
            appState={appState}
          />
        )}
        {page === 'study' && (
          <StudyPage
            appState={appState}
            onRefreshState={refreshState}
            onAskAi={handleAskAi}
            initialTrack={studyTrackIntent}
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
            initialMode={gamesModeIntent}
          />
        )}
        {page === 'how-to-use' && <HowToUsePage />}
      </main>

      <footer className="app-footer">
        <span className="app-footer-brand">🐱 STEM ENGLISH</span>
        <span>Smart English Learning • Dự án STEM / KHKT THPT</span>
      </footer>
    </div>
  );
}

