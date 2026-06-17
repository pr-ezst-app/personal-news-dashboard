import Icon from '@/components/ui/icon';

const games = [
  { league: 'NBA', home: 'Warriors', away: 'Lakers', hs: 102, as: 98, status: 'Q4 · 2:14', live: true },
  { league: 'NFL', home: '49ers', away: 'Seahawks', hs: 21, as: 17, status: 'Final', live: false },
  { league: 'MLS', home: 'LAFC', away: 'Sounders', hs: 2, as: 2, status: '78\'', live: true },
];

const SportsCard = ({ delay = 0 }: { delay?: number }) => {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="glass glass-hover rounded-3xl p-6 col-span-12 lg:col-span-3 opacity-0 animate-fade-in-up"
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div className="w-9 h-9 rounded-xl bg-violet-400/15 flex items-center justify-center">
          <Icon name="Trophy" size={18} className="text-violet-300" />
        </div>
        <h3 className="font-display font-semibold text-white">Sports</h3>
      </div>

      <div className="space-y-3">
        {games.map((g, i) => (
          <div key={i} className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold tracking-wider text-white/40">{g.league}</span>
              <span className={`text-[10px] font-semibold flex items-center gap-1 ${g.live ? 'text-rose-300' : 'text-white/40'}`}>
                {g.live && <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />}
                {g.status}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-white font-medium">{g.home}</span>
              <span className="font-display font-bold text-white">{g.hs}</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-white/60 font-medium">{g.away}</span>
              <span className="font-display font-bold text-white/60">{g.as}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SportsCard;