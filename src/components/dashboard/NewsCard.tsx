import Icon from '@/components/ui/icon';

const news = [
  { tag: 'Tech', title: 'New AI chip promises 3x faster on-device processing', time: '12m', accent: 'text-sky-300 bg-sky-400/15' },
  { tag: 'World', title: 'Global summit reaches landmark climate agreement', time: '38m', accent: 'text-emerald-300 bg-emerald-400/15' },
  { tag: 'Business', title: 'Markets rally as inflation cools more than expected', time: '1h', accent: 'text-violet-300 bg-violet-400/15' },
  { tag: 'Science', title: 'Telescope captures sharpest image of distant galaxy', time: '2h', accent: 'text-rose-300 bg-rose-400/15' },
];

const NewsCard = ({ delay = 0 }: { delay?: number }) => {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="glass glass-hover rounded-3xl p-6 col-span-12 md:col-span-7 lg:col-span-7 opacity-0 animate-fade-in-up"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-rose-400/15 flex items-center justify-center">
            <Icon name="Newspaper" size={18} className="text-rose-300" />
          </div>
          <h3 className="font-display font-semibold text-white">Top Stories</h3>
        </div>
        <Icon name="ArrowUpRight" size={18} className="text-white/40" />
      </div>

      <div className="space-y-1">
        {news.map((n, i) => (
          <div key={i} className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer">
            <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${n.accent}`}>{n.tag}</span>
            <p className="text-sm text-white/80 group-hover:text-white transition-colors flex-1 leading-snug">{n.title}</p>
            <span className="text-xs text-white/30 flex-shrink-0">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsCard;