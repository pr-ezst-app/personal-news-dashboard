import Icon from '@/components/ui/icon';

const hourly = [
  { t: 'Now', temp: 21, icon: 'Sun' },
  { t: '13:00', temp: 23, icon: 'CloudSun' },
  { t: '14:00', temp: 24, icon: 'Sun' },
  { t: '15:00', temp: 22, icon: 'CloudSun' },
  { t: '16:00', temp: 20, icon: 'Cloud' },
  { t: '17:00', temp: 18, icon: 'CloudDrizzle' },
];

const WeatherCard = ({ delay = 0 }: { delay?: number }) => {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className="glass glass-hover rounded-3xl p-6 col-span-12 md:col-span-7 lg:col-span-5 overflow-hidden relative opacity-0 animate-fade-in-up"
    >
      <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-amber-400/20 blur-3xl animate-float" />
      <div className="flex items-start justify-between relative z-10">
        <div>
          <div className="flex items-center gap-2 text-white/50 text-sm font-medium">
            <Icon name="MapPin" size={14} />
            San Francisco
          </div>
          <div className="mt-3 flex items-start">
            <span className="font-display text-7xl font-bold text-white leading-none">21°</span>
            <Icon name="Sun" size={28} className="text-amber-300 ml-2 mt-1 animate-spin-slow" />
          </div>
          <p className="text-white/60 mt-2 font-medium">Sunny · Feels like 23°</p>
        </div>
        <div className="text-right text-sm text-white/50 space-y-2">
          <div className="flex items-center gap-1.5 justify-end"><Icon name="Droplets" size={14} className="text-sky-300" /> 38%</div>
          <div className="flex items-center gap-1.5 justify-end"><Icon name="Wind" size={14} className="text-emerald-300" /> 12 km/h</div>
          <div className="flex items-center gap-1.5 justify-end"><Icon name="Sunrise" size={14} className="text-orange-300" /> 6:42</div>
        </div>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto scrollbar-hide relative z-10">
        {hourly.map((h, i) => (
          <div
            key={i}
            className="flex-shrink-0 flex flex-col items-center gap-2 px-4 py-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
          >
            <span className="text-xs text-white/50 font-medium">{h.t}</span>
            <Icon name={h.icon} size={20} className="text-amber-200" />
            <span className="text-sm font-semibold text-white">{h.temp}°</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherCard;