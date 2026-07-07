import { useState } from 'react';
import { useSettings, GRADER_MODELS, type GraderModel } from '../store/useSettings';
import { useGameStore } from '../store/useGameStore';

interface Props {
  onClose: () => void;
}

export default function Settings({ onClose }: Props) {
  const apiKey = useSettings((s) => s.apiKey);
  const model = useSettings((s) => s.model);
  const setApiKey = useSettings((s) => s.setApiKey);
  const setModel = useSettings((s) => s.setModel);
  const clearApiKey = useSettings((s) => s.clearApiKey);
  const resetProgress = useGameStore((s) => s.resetProgress);

  const [draft, setDraft] = useState(apiKey);
  const [saved, setSaved] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const handleSave = () => {
    setApiKey(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 pb-24 pt-6 dark:bg-slate-900">
      <div className="mx-auto max-w-md space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">設定</h1>
          <button onClick={onClose} className="text-xs text-slate-400 dark:text-slate-500">
            閉じる ✕
          </button>
        </div>

        {/* AI採点 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
          <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200">🤖 ボス戦のAI採点</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            ボス戦の「和文英訳」は、APIキーがなくても
            <span className="font-bold text-emerald-600 dark:text-emerald-400">デモ採点（オフライン）</span>
            で今すぐ遊べます。ご自身のClaude APIキーを入れると、AIがより自然に添削・採点します。
          </p>

          <label className="mt-3 block text-xs font-bold text-slate-500 dark:text-slate-400">
            Claude APIキー（任意）
          </label>
          <div className="mt-1 flex gap-2">
            <input
              type={revealed ? 'text' : 'password'}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="sk-ant-..."
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            <button
              onClick={() => setRevealed((v) => !v)}
              className="rounded-xl bg-slate-100 px-3 text-xs font-bold text-slate-500 dark:bg-slate-700 dark:text-slate-300"
            >
              {revealed ? '隠す' : '表示'}
            </button>
          </div>
          <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
            キーはこの端末のブラウザ（localStorage）にのみ保存され、外部には送信されません（採点時のみAnthropic APIに直接送られます）。
          </p>

          <label className="mt-3 block text-xs font-bold text-slate-500 dark:text-slate-400">採点モデル</label>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value as GraderModel)}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-emerald-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {GRADER_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>

          <div className="mt-3 flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 rounded-xl bg-emerald-500 py-2 text-sm font-bold text-white transition-transform active:scale-95"
            >
              {saved ? '保存しました ✓' : '保存'}
            </button>
            <button
              onClick={() => {
                clearApiKey();
                setDraft('');
              }}
              className="rounded-xl bg-slate-100 px-4 text-sm font-bold text-slate-500 dark:bg-slate-700 dark:text-slate-300"
            >
              クリア
            </button>
          </div>
        </div>

        {/* データ管理 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
          <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200">🗑️ データ管理</h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            進捗（レベル・幻獣・攻略状況）をすべて初期化します。取り消せません。
          </p>
          <button
            onClick={() => {
              if (confirm('本当にすべての進捗を初期化しますか？')) resetProgress();
            }}
            className="mt-3 w-full rounded-xl bg-rose-50 py-2 text-sm font-bold text-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
          >
            進捗を初期化する
          </button>
        </div>
      </div>
    </div>
  );
}
