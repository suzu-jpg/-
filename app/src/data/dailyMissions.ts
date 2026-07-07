import type { DailyMissionDef } from '../types';

// 毎日リセットされるデイリーミッション定義(固定3種)
export const DAILY_MISSION_DEFS: DailyMissionDef[] = [
  {
    id: 'answer5',
    title: '今日の腕試し',
    description: '問題に5問正解する',
    target: 5,
    reward: { coins: 15, exp: 10 },
  },
  {
    id: 'answer15',
    title: 'コツコツ特訓',
    description: '問題に15問正解する',
    target: 15,
    reward: { coins: 40, exp: 25 },
  },
  {
    id: 'streak3',
    title: '集中力アップ',
    description: '3連続で正解する',
    target: 3,
    reward: { coins: 20, exp: 15 },
  },
];

export function todayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
