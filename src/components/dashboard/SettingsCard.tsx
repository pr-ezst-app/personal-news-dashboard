import { useState } from 'react';
import Icon from '@/components/ui/icon';

const toggles = [
  { label: 'Dark mode', icon: 'Moon', on: true },
  { label: 'Notifications', icon: 'Bell', on: true },
  { label: 'Auto-refresh', icon: 'RefreshCw', on: false },
  { label: 'Compact view', icon: 'LayoutGrid', on: false },
];

const SettingsCard = ({ delay = 0 }: { delay?: number }) => {
  const [state, setState] = useState(toggles.map((t) => t.on));

  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="glass glass-hover rounded-3xl p-6 col-span-12 lg:col-span-4 opacity-0 animate-fade-in-up"
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-9 h-9 rounded-xl bg-amber-400/15 flex items-center justify-center">
          <Icon name="Settings" size={18} className="text-amber-300" />
        </div>
        <h3 className="font-display font-semibold text-white">Settings</h3>
      </div>

      <div className="space-y-2">
        {toggles.map((t, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-white/5">
            <div className="flex items-center gap-3">
              <Icon name={t.icon} size={16} className="text-white/60" />
              <span className="text-sm text-white/80 font-medium">{t.label}</span>
            </div>
            <button
              onClick={() => setState((s) => s.map((v, idx) => (idx === i ? !v : v)))}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 ${
                state[i] ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500' : 'bg-white/15'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${
                  state[i] ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingsCard;