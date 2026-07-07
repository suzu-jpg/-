import type { Tab } from '../types';

const ITEMS: { key: Tab; label: string; icon: string }[] = [
  { key: 'home', label: 'ホーム', icon: '🏠' },
  { key: 'map', label: '攻略マップ', icon: '🗺️' },
  { key: 'zukan', label: '図鑑', icon: '📖' },
  { key: 'achievements', label: '実績', icon: '🏆' },
];

interface Props {
  tab: Tab;
  onChange: (tab: Tab) => void;
}

export default function NavBar({ tab, onChange }: Props) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-md">
        {ITEMS.map((item) => (
          <button
            key={item.key}
            onClick={() => onChange(item.key)}
            className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors ${
              tab === item.key ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
