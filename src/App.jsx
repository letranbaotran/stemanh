import React, { useState, useEffect, useCallback } from 'react';
import {
  Home, BookOpen, GraduationCap, Gamepad2, Menu, X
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
import EnglishDungeonPage from './pages/EnglishDungeonPage';
import SpecializedPracticeBox from './components/SpecializedPracticeBox';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'dictionary', label: 'Dictionary', icon: BookOpen },
  { id: 'study', label: 'Study', icon: GraduationCap },
  { id: 'games', label: 'Games', icon: Gamepad2 }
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
    if (itemId === 'home') return page === 'home';
    if (itemId === 'dictionary') return page === 'dictionary' || page === 'vocabulary';
    if (itemId === 'study') return page === 'study' || STUDY_SUBPAGES.has(page);
    return page === itemId;
  };

  const handleLookupFromHome = (word) => {
    setLookupWordIntent(word);
    handleNavigate('dictionary');
  };

  const handleAskAi = (payload) => {
    setAiPrefill({ ...payload, _ts: Date.now() });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand" onClick={() => handleNavigate('home')}>
            <div
              className="brand-badge"
              aria-hidden="true"
              style={{
                background: 'linear-gradient(135deg, #38bdf8 0%, #818cf8 55%, #a78bfa 100%)',
                borderRadius: '14px',
                fontSize: '1.25rem'
              }}
            >
              🐱
            </div>
            <div>
              <span className="brand-title" style={{ color: '#1e3a8a' }}>STEM ENGLISH</span>
              <span className="brand-sub" style={{ color: '#7c3aed' }}>✨ Study Buddy THPT</span>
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
                  className={`nav-btn ${isNavItemActive(item.id) ? 'active' : ''}`}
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
            onNavigate={handleNavigate}
            onLookupWord={handleLookupFromHome}
            initialTrack={studyTrackIntent}
          />
        )}
        {(page === 'dictionary' || page === 'vocabulary') && (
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
          <EnglishDungeonPage
            onRefreshState={refreshState}
          />
        )}
        {page === 'specialized' && (
          <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => handleNavigate('home')}>
                ← Quay lại Trang chủ
              </button>
            </div>
            <SpecializedPracticeBox onRefreshState={refreshState} onAskAi={handleAskAi} />
          </div>
        )}
        {page === 'how-to-use' && <HowToUsePage />}
      </main>

      <footer style={{ borderTop: '1.5px solid #dbeafe', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', padding: '1rem 1.25rem', textAlign: 'center', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
        <span style={{ fontWeight: 800, color: '#1e3a8a' }}>STEM ENGLISH</span> • Home • Dictionary • Study (Basic &amp; Advanced) • English Dungeon
      </footer>
    </div>
  );
}

