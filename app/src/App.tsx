import { useEffect, useState } from 'react';
import { useGameStore } from './store/useGameStore';
import NavBar from './components/NavBar';
import HomeDashboard from './components/HomeDashboard';
import StageMap from './components/StageMap';
import Zukan from './components/Zukan';
import Achievements from './components/Achievements';
import QuizView from './components/QuizView';
import BossBattle from './components/BossBattle';
import Settings from './components/Settings';
import type { StageLevel, StagePhase, Tab } from './types';

export default function App() {
  const ensureDailyState = useGameStore((s) => s.ensureDailyState);
  const startSession = useGameStore((s) => s.startSession);
  const [tab, setTab] = useState<Tab>('home');
  const [quiz, setQuiz] = useState<{ level: StageLevel; phase: StagePhase } | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    ensureDailyState();
  }, [ensureDailyState]);

  const handleStart = (level: StageLevel, phase: StagePhase) => {
    if (phase === 'battle') {
      startSession(level, 'battle');
    }
    setQuiz({ level, phase });
  };

  if (quiz) {
    if (quiz.phase === 'boss') {
      return <BossBattle level={quiz.level} onExit={() => setQuiz(null)} />;
    }
    return <QuizView level={quiz.level} phase={quiz.phase} onExit={() => setQuiz(null)} />;
  }

  if (showSettings) {
    return <Settings onClose={() => setShowSettings(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-900">
      <div className="mx-auto max-w-md px-4 pt-6">
        {tab === 'home' && <HomeDashboard onNavigate={setTab} onOpenSettings={() => setShowSettings(true)} />}
        {tab === 'map' && <StageMap onStart={handleStart} />}
        {tab === 'zukan' && <Zukan />}
        {tab === 'achievements' && <Achievements />}
      </div>
      <NavBar tab={tab} onChange={setTab} />
    </div>
  );
}
