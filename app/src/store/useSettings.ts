import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// AI採点で使えるモデル(ユーザー自身のAPIキーで課金される)
export const GRADER_MODELS = [
  { id: 'claude-opus-4-8', label: 'Claude Opus 4.8（最高精度）' },
  { id: 'claude-sonnet-5', label: 'Claude Sonnet 5（バランス）' },
  { id: 'claude-haiku-4-5', label: 'Claude Haiku 4.5（低コスト・高速）' },
] as const;

export type GraderModel = (typeof GRADER_MODELS)[number]['id'];

interface SettingsState {
  apiKey: string;
  model: GraderModel;
  setApiKey: (key: string) => void;
  setModel: (model: GraderModel) => void;
  clearApiKey: () => void;
  /** AI採点が使えるか(キーが設定済みか) */
  hasApiKey: () => boolean;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set, get) => ({
      apiKey: '',
      model: 'claude-opus-4-8',
      setApiKey: (key) => set({ apiKey: key.trim() }),
      setModel: (model) => set({ model }),
      clearApiKey: () => set({ apiKey: '' }),
      hasApiKey: () => get().apiKey.trim().length > 0,
    }),
    { name: 'eigo-genjuu-quest-settings' },
  ),
);
