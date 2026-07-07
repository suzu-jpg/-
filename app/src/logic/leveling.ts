// レベル/経験値まわりの計算ロジック

/** そのレベルから次のレベルに上がるのに必要な経験値 */
export function expToNextLevel(level: number): number {
  return 20 + level * 15;
}

export interface LevelUpResult {
  level: number;
  exp: number;
  leveledUp: boolean;
  levelsGained: number;
}

/** 経験値を加算し、レベルアップがあれば繰り上げて返す */
export function addExp(level: number, exp: number, gained: number): LevelUpResult {
  let curLevel = level;
  let curExp = exp + gained;
  let levelsGained = 0;

  while (curExp >= expToNextLevel(curLevel)) {
    curExp -= expToNextLevel(curLevel);
    curLevel += 1;
    levelsGained += 1;
  }

  return { level: curLevel, exp: curExp, leveledUp: levelsGained > 0, levelsGained };
}

/** 正解数に応じた獲得経験値。連続正解(コンボ)が多いほどボーナスが乗る */
export function calcExpGain(streak: number): number {
  const base = 8;
  const bonus = Math.min(streak, 10) * 2;
  return base + bonus;
}

export function calcCoinGain(streak: number): number {
  const base = 4;
  const bonus = Math.min(streak, 10);
  return base + bonus;
}
