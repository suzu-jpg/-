import { useEffect, useState } from 'react';
import { useGameStore } from './store/useGameStore';
import NavBar from './components/NavBar';
import HomeDashboard from './components/HomeDashboard';
import StageMap from './components/StageMap';
import Zukan from './components/Zukan';
import Achievements from './components/Achievements';
import QuizView from './components/QuizView';
import type { StageLevel, StagePhase, Tab } from './types';

export default function App() {
  const ensureDailyState = useGameStore((s) => s.ensureDailyState);
  const startSession = useGameStore((s) => s.startSession);
  const [tab, setTab] = useState<Tab>('home');
  const [quiz, setQuiz] = useState<{ level: StageLevel; phase: StagePhase } | null>(null);

  useEffect(() => {
    ensureDailyState();
  }, [ensureDailyState]);

  const handleStart = (level: StageLevel, phase: StagePhase) => {
    startSession(level, phase);
    setQuiz({ level, phase });
  };

  if (quiz) {
    return <QuizView level={quiz.level} phase={quiz.phase} onExit={() => setQuiz(null)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-900">
      <div className="mx-auto max-w-md px-4 pt-6">
        {tab === 'home' && <HomeDashboard onNavigate={setTab} />}
        {tab === 'map' && <StageMap onStart={handleStart} />}
        {tab === 'zukan' && <Zukan />}
        {tab === 'achievements' && <Achievements />}
      </div>
      <NavBar tab={tab} onChange={setTab} />
    </div>
  );
}
