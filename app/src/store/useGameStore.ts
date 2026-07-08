import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AchievementCheckCtx,
  DailyMissionProgress,
  EvolutionBranch,
  OwnedCreature,
  QuestionRecord,
  StageLevel,
  StagePhase,
} from '../types';
import { QUESTIONS_BY_LEVEL, BOSS_QUESTION_COUNT, BOSS_PASS_THRESHOLD, BATTLE_QUESTION_COUNT } from '../data/questions';
import { CREATURE_SPECIES, getCreatureStage, getSpecies } from '../data/creatures';
import { DAILY_MISSION_DEFS, todayKey } from '../data/dailyMissions';
import { ACHIEVEMENT_DEFS } from '../data/achievements';
import { addExp, calcExpGain, calcCoinGain } from '../logic/leveling';
import { selectQuestions, shuffleForDisplay, type DisplayQuestion } from '../logic/quizEngine';

const HATCH_COST = 50;

function bumpMission(dict: Record<string, DailyMissionProgress>, id: string) {
  const def = DAILY_MISSION_DEFS.find((d) => d.id === id);
  const prog = dict[id];
  if (!def || !prog || prog.claimed) return;
  dict[id] = { ...prog, progress: Math.min(def.target, prog.progress + 1) };
}

interface SessionState {
  stageLevel: StageLevel;
  phase: StagePhase;
  questions: DisplayQuestion[];
  index: number;
  correctCount: number;
  wrongCount: number;
}

export interface SessionResult {
  phase: StagePhase;
  level: StageLevel;
  correctCount: number;
  wrongCount: number;
  total: number;
  bossPassed?: boolean;
  avgScore?: number; // 和文英訳ボス戦の平均スコア
  stageUnlocked: boolean;
  unlockedSpeciesId?: string;
  newAchievements: string[];
}

interface GameState {
  playerLevel: number;
  playerExp: number;
  coins: number;
  ownedCreatures: Record<string, OwnedCreature>;
  activeSpeciesId: string;
  unlockedStages: StageLevel[];
  clearedBosses: StageLevel[];
  history: Record<string, QuestionRecord>;
  totalCorrect: number;
  totalWrong: number;
  streak: number;
  bestStreak: number;
  lastLoginDate: string | null;
  loginStreak: number;
  dailyDate: string;
  dailyProgress: Record<string, DailyMissionProgress>;
  unlockedAchievements: string[];

  session: SessionState | null;

  ensureDailyState: () => void;
  startSession: (level: StageLevel, phase: StagePhase) => void;
  answerCurrent: (choiceIndex: number) => { correct: boolean; correctIndex: number; explanation: string };
  nextQuestion: () => void;
  finishSession: () => SessionResult | null;
  hatchCreature: (speciesId: string) => boolean;
  setActiveCreature: (speciesId: string) => void;
  /** 最終進化に到達した幻獣の進化先(かっこよさ/可愛さ)を選ぶ */
  chooseEvolutionBranch: (speciesId: string, branch: EvolutionBranch) => boolean;
  claimDailyMission: (id: string) => boolean;
  evaluateAchievements: () => string[];
  /** 和文英訳1問ぶんの報酬(スコアに応じた経験値・コイン)を付与する */
  awardCompositionReward: (score: number) => void;
  /** ボス戦(和文英訳)の結果を確定し、解放・実績などを反映する */
  resolveBoss: (level: StageLevel, passed: boolean) => SessionResult;
  resetProgress: () => void;
}

function initialDailyProgress(): Record<string, DailyMissionProgress> {
  const map: Record<string, DailyMissionProgress> = {};
  DAILY_MISSION_DEFS.forEach((m) => {
    map[m.id] = { id: m.id, progress: 0, claimed: false };
  });
  return map;
}

const initialState = {
  playerLevel: 1,
  playerExp: 0,
  coins: 20,
  ownedCreatures: { leaf: { speciesId: 'leaf', level: 1, exp: 0 } } as Record<string, OwnedCreature>,
  activeSpeciesId: 'leaf',
  unlockedStages: [1] as StageLevel[],
  clearedBosses: [] as StageLevel[],
  history: {} as Record<string, QuestionRecord>,
  totalCorrect: 0,
  totalWrong: 0,
  streak: 0,
  bestStreak: 0,
  lastLoginDate: null as string | null,
  loginStreak: 0,
  dailyDate: '',
  dailyProgress: initialDailyProgress(),
  unlockedAchievements: [] as string[],
  session: null as SessionState | null,
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState,

      ensureDailyState: () => {
        const today = todayKey();
        const s = get();
        if (s.dailyDate === today) return;

        let loginStreak = 1;
        if (s.lastLoginDate) {
          const prev = new Date(s.lastLoginDate).getTime();
          const cur = new Date(today).getTime();
          const diffDays = Math.round((cur - prev) / 86400000);
          loginStreak = diffDays === 1 ? s.loginStreak + 1 : 1;
        }

        set({
          dailyDate: today,
          lastLoginDate: today,
          loginStreak,
          dailyProgress: initialDailyProgress(),
        });
        get().evaluateAchievements();
      },

      startSession: (level, phase) => {
        const s = get();
        const pool = QUESTIONS_BY_LEVEL[level];
        const count = phase === 'boss' ? BOSS_QUESTION_COUNT : BATTLE_QUESTION_COUNT;
        const picked = selectQuestions(pool, count, s.history);
        const questions = picked.map(shuffleForDisplay);
        set({ session: { stageLevel: level, phase, questions, index: 0, correctCount: 0, wrongCount: 0 } });
      },

      answerCurrent: (choiceIndex) => {
        const s = get();
        const session = s.session;
        if (!session) throw new Error('no active session');
        const q = session.questions[session.index];
        const correct = choiceIndex === q.correctIndex;
        const now = Date.now();

        set((st) => {
          const rec = st.history[q.id] ?? { correctCount: 0, wrongCount: 0, lastSeenAt: 0, lastResult: null };
          const newRec: QuestionRecord = {
            correctCount: rec.correctCount + (correct ? 1 : 0),
            wrongCount: rec.wrongCount + (correct ? 0 : 1),
            lastSeenAt: now,
            lastResult: correct ? 'correct' : 'wrong',
          };

          const newStreak = correct ? st.streak + 1 : 0;
          const newBest = Math.max(st.bestStreak, newStreak);

          let playerLevel = st.playerLevel;
          let playerExp = st.playerExp;
          let coins = st.coins;
          let ownedCreatures = st.ownedCreatures;

          if (correct) {
            const expGain = calcExpGain(newStreak);
            const coinGain = calcCoinGain(newStreak);
            const playerResult = addExp(playerLevel, playerExp, expGain);
            playerLevel = playerResult.level;
            playerExp = playerResult.exp;
            coins += coinGain;

            const active = st.ownedCreatures[st.activeSpeciesId];
            if (active) {
              const creatureResult = addExp(active.level, active.exp, expGain);
              ownedCreatures = {
                ...st.ownedCreatures,
                [st.activeSpeciesId]: { ...active, level: creatureResult.level, exp: creatureResult.exp },
              };
            }
          }

          const dailyProgress = { ...st.dailyProgress };
          if (correct) {
            bumpMission(dailyProgress, 'answer5');
            bumpMission(dailyProgress, 'answer15');
            if (newStreak >= 3) {
              const m = dailyProgress['streak3'];
              if (m && !m.claimed) dailyProgress['streak3'] = { ...m, progress: Math.max(m.progress, 3) };
            }
          }

          return {
            history: { ...st.history, [q.id]: newRec },
            streak: newStreak,
            bestStreak: newBest,
            totalCorrect: st.totalCorrect + (correct ? 1 : 0),
            totalWrong: st.totalWrong + (correct ? 0 : 1),
            playerLevel,
            playerExp,
            coins,
            ownedCreatures,
            dailyProgress,
            session: {
              ...st.session!,
              correctCount: st.session!.correctCount + (correct ? 1 : 0),
              wrongCount: st.session!.wrongCount + (correct ? 0 : 1),
            },
          };
        });

        return { correct, correctIndex: q.correctIndex, explanation: q.explanation };
      },

      nextQuestion: () => {
        set((s) => (s.session ? { session: { ...s.session, index: s.session.index + 1 } } : {}));
      },

      finishSession: () => {
        const s = get();
        const session = s.session;
        if (!session) return null;

        let stageUnlocked = false;
        let unlockedSpeciesId: string | undefined;
        let bossPassed: boolean | undefined;

        if (session.phase === 'boss') {
          bossPassed = session.correctCount >= BOSS_PASS_THRESHOLD;
          if (bossPassed && !s.clearedBosses.includes(session.stageLevel)) {
            set((st) => ({ clearedBosses: [...st.clearedBosses, session.stageLevel] }));
            const nextLevel = (session.stageLevel + 1) as StageLevel;
            if (nextLevel <= 4 && !get().unlockedStages.includes(nextLevel)) {
              set((st) => ({ unlockedStages: [...st.unlockedStages, nextLevel] }));
              stageUnlocked = true;
              const species = CREATURE_SPECIES.find((sp) => sp.unlockStage === nextLevel);
              if (species) unlockedSpeciesId = species.id;
            }
          }
        }

        const newAchievements = get().evaluateAchievements();

        const result: SessionResult = {
          phase: session.phase,
          level: session.stageLevel,
          correctCount: session.correctCount,
          wrongCount: session.wrongCount,
          total: session.questions.length,
          bossPassed,
          stageUnlocked,
          unlockedSpeciesId,
          newAchievements,
        };

        set({ session: null });
        return result;
      },

      awardCompositionReward: (score) => {
        // スコア(0〜100)に比例した経験値・コインを付与
        const expGain = Math.round(6 + (score / 100) * 24); // 6〜30
        const coinGain = Math.round(3 + (score / 100) * 15); // 3〜18
        set((st) => {
          const playerResult = addExp(st.playerLevel, st.playerExp, expGain);
          let ownedCreatures = st.ownedCreatures;
          const active = st.ownedCreatures[st.activeSpeciesId];
          if (active) {
            const creatureResult = addExp(active.level, active.exp, expGain);
            ownedCreatures = {
              ...st.ownedCreatures,
              [st.activeSpeciesId]: { ...active, level: creatureResult.level, exp: creatureResult.exp },
            };
          }
          return {
            playerLevel: playerResult.level,
            playerExp: playerResult.exp,
            coins: st.coins + coinGain,
            ownedCreatures,
          };
        });
      },

      resolveBoss: (level, passed) => {
        const s = get();
        let stageUnlocked = false;
        let unlockedSpeciesId: string | undefined;

        if (passed && !s.clearedBosses.includes(level)) {
          set((st) => ({ clearedBosses: [...st.clearedBosses, level] }));
          const nextLevel = (level + 1) as StageLevel;
          if (nextLevel <= 4 && !get().unlockedStages.includes(nextLevel)) {
            set((st) => ({ unlockedStages: [...st.unlockedStages, nextLevel] }));
            stageUnlocked = true;
            const species = CREATURE_SPECIES.find((sp) => sp.unlockStage === nextLevel);
            if (species) unlockedSpeciesId = species.id;
          }
        }

        const newAchievements = get().evaluateAchievements();

        return {
          phase: 'boss',
          level,
          correctCount: 0,
          wrongCount: 0,
          total: 0,
          bossPassed: passed,
          stageUnlocked,
          unlockedSpeciesId,
          newAchievements,
        };
      },

      hatchCreature: (speciesId) => {
        const s = get();
        if (s.ownedCreatures[speciesId]) return false;
        const species = getSpecies(speciesId);
        if (!s.unlockedStages.includes(species.unlockStage)) return false;
        if (s.coins < HATCH_COST) return false;

        set((st) => ({
          coins: st.coins - HATCH_COST,
          ownedCreatures: { ...st.ownedCreatures, [speciesId]: { speciesId, level: 1, exp: 0 } },
          activeSpeciesId: speciesId,
        }));
        get().evaluateAchievements();
        return true;
      },

      setActiveCreature: (speciesId) => {
        const s = get();
        if (!s.ownedCreatures[speciesId]) return;
        set({ activeSpeciesId: speciesId });
      },

      chooseEvolutionBranch: (speciesId, branch) => {
        const s = get();
        const owned = s.ownedCreatures[speciesId];
        if (!owned || owned.branch) return false;
        const species = getSpecies(speciesId);
        const finalLevel = species.finalForms.cool.requiredLevel;
        if (owned.level < finalLevel) return false;

        set((st) => ({
          ownedCreatures: { ...st.ownedCreatures, [speciesId]: { ...owned, branch } },
        }));
        get().evaluateAchievements();
        return true;
      },

      claimDailyMission: (id) => {
        const s = get();
        const def = DAILY_MISSION_DEFS.find((d) => d.id === id);
        const prog = s.dailyProgress[id];
        if (!def || !prog || prog.claimed || prog.progress < def.target) return false;

        set((st) => {
          const r = addExp(st.playerLevel, st.playerExp, def.reward.exp);
          return {
            playerLevel: r.level,
            playerExp: r.exp,
            coins: st.coins + def.reward.coins,
            dailyProgress: { ...st.dailyProgress, [id]: { ...prog, claimed: true } },
          };
        });
        return true;
      },

      evaluateAchievements: () => {
        const s = get();
        const ctx: AchievementCheckCtx = {
          playerLevel: s.playerLevel,
          totalCorrect: s.totalCorrect,
          bestStreak: s.bestStreak,
          loginStreak: s.loginStreak,
          clearedBosses: s.clearedBosses,
          ownedCreatureCount: Object.keys(s.ownedCreatures).length,
          maxCreatureStage: Math.max(
            0,
            ...Object.values(s.ownedCreatures).map((c) => getCreatureStage(c.speciesId, c.level, c.branch).index),
          ),
        };
        const newly = ACHIEVEMENT_DEFS.filter((a) => !s.unlockedAchievements.includes(a.id) && a.check(ctx)).map(
          (a) => a.id,
        );
        if (newly.length > 0) {
          set((st) => ({ unlockedAchievements: [...st.unlockedAchievements, ...newly] }));
        }
        return newly;
      },

      resetProgress: () => {
        set({ ...initialState, dailyProgress: initialDailyProgress() });
      },
    }),
    {
      name: 'eigo-genjuu-quest-save',
      partialize: (state) => {
        const { session: _session, ...rest } = state;
        return rest;
      },
    },
  ),
);
