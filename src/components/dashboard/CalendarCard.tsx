import Icon from '@/components/ui/icon';

const events = [
  { time: '09:00', title: 'Team standup', color: 'bg-sky-400' },
  { time: '11:30', title: 'Design review', color: 'bg-violet-400' },
  { time: '14:00', title: 'Lunch w/ Alex', color: 'bg-emerald-400' },
  { time: '16:30', title: 'Gym session', color: 'bg-rose-400' },
];

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const today = 4;

const CalendarCard = ({ delay = 0 }: { delay?: number }) => {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="glass glass-hover rounded-3xl p-6 col-span-12 md:col-span-5 lg:col-span-5 opacity-0 animate-fade-in-up"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-400/15 flex items-center justify-center">
            <Icon name="CalendarDays" size={18} className="text-emerald-300" />
          </div>
          <h3 className="font-display font-semibold text-white">Today</h3>
        </div>
        <span className="text-xs text-white/40 font-medium">Jun 17</span>
      </div>

      <div className="grid grid-cols-7 gap-1.5 mb-5">
        {days.map((d, i) => (
          <div
            key={i}
            className={`aspect-square rounded-xl flex flex-col items-center justify-center text-xs font-semibold transition-colors ${
              i === today
                ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white'
                : 'bg-white/5 text-white/50 hover:bg-white/10'
            }`}
          >
            <span className="opacity-60 text-[10px]">{d}</span>
            <span>{15 + i}</span>
          </div>
        ))}
      </div>

      <div className="space-y-2.5">
        {events.map((e, i) => (
          <div key={i} className="flex items-center gap-3 p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
            <div className={`w-1 h-8 rounded-full ${e.color}`} />
            <span className="font-display text-sm font-semibold text-white/80 w-12">{e.time}</span>
            <span className="text-sm text-white">{e.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarCard;