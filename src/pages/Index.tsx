import { useEffect, useState } from 'react';
import Icon from '@/components/ui/icon';
import WeatherCard from '@/components/dashboard/WeatherCard';
import TrafficCard from '@/components/dashboard/TrafficCard';
import SportsCard from '@/components/dashboard/SportsCard';
import NewsCard from '@/components/dashboard/NewsCard';
import CalendarCard from '@/components/dashboard/CalendarCard';
import SettingsCard from '@/components/dashboard/SettingsCard';

const Index = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="min-h-screen mesh-bg">
      <div className="max-w-7xl mx-auto px-5 py-10 md:px-8 md:py-14">
        <header className="flex items-center justify-between mb-10 opacity-0 animate-fade-in-up">
          <div>
            <div className="flex items-center gap-2 text-white/40 text-sm font-medium mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold">
              <span className="text-white">{greeting}, </span>
              <span className="text-gradient">Alex</span>
            </h1>
          </div>
          <div className="text-right hidden sm:block">
            <div className="font-display text-3xl md:text-4xl font-bold text-white tabular-nums">
              {now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
            </div>
            <div className="flex items-center gap-2 justify-end mt-1 text-white/40 text-sm">
              <Icon name="Wifi" size={14} />
              <Icon name="BatteryFull" size={16} />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-4 md:gap-5">
          <WeatherCard delay={0} />
          <TrafficCard delay={80} />
          <SportsCard delay={160} />
          <NewsCard delay={240} />
          <CalendarCard delay={320} />
          <SettingsCard delay={400} />
        </div>
      </div>
    </div>
  );
};

export default Index;