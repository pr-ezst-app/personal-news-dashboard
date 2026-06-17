import Icon from '@/components/ui/icon';

const routes = [
  { name: 'Home → Office', time: '24 min', status: 'Light', color: 'emerald', delay: '+2 min' },
  { name: 'Office → Gym', time: '11 min', status: 'Moderate', color: 'amber', delay: '+5 min' },
  { name: 'Gym → Home', time: '32 min', status: 'Heavy', color: 'rose', delay: '+14 min' },
];

const colorMap: Record<string, string> = {
  emerald: 'text-emerald-300 bg-emerald-400/15',
  amber: 'text-amber-300 bg-amber-400/15',
  rose: 'text-rose-300 bg-rose-400/15',
};

const TrafficCard = ({ delay = 0 }: { delay?: number }) => {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="glass glass-hover rounded-3xl p-6 col-span-12 md:col-span-5 lg:col-span-4 opacity-0 animate-fade-in-up"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-sky-400/15 flex items-center justify-center">
            <Icon name="Navigation" size={18} className="text-sky-300" />
          </div>
          <h3 className="font-display font-semibold text-white">Traffic</h3>
        </div>
        <span className="text-xs text-white/40 font-medium">Live</span>
      </div>

      <div className="space-y-3">
        {routes.map((r, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
            <div>
              <p className="text-sm font-medium text-white">{r.name}</p>
              <p className="text-xs text-white/40 mt-0.5">{r.delay} vs usual</p>
            </div>
            <div className="text-right">
              <p className="font-display font-semibold text-white">{r.time}</p>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${colorMap[r.color]}`}>{r.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrafficCard;