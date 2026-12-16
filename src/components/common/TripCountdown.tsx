import React, { useState, useEffect } from 'react';
import { TRIP_COUNTDOWN_TARGET, TRIP_DATA } from '../../data/trip';
import { Clock, Calendar } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(TRIP_COUNTDOWN_TARGET).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

interface TripCountdownProps {
  compact?: boolean;
}

export const TripCountdown: React.FC<TripCountdownProps> = ({ compact = false }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINS', value: timeLeft.minutes },
    { label: 'SECS', value: timeLeft.seconds },
  ];

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-goa-navy/80 border border-goa-border text-xs font-medium text-slate-200">
        <Clock className="w-3.5 h-3.5 text-goa-orange animate-pulse" />
        <span>{timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s until Goa</span>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-center gap-2 mb-3 text-xs md:text-sm font-semibold tracking-widest uppercase text-goa-tealLight">
        <Calendar className="w-4 h-4 text-goa-orange" />
        <span>Departure Countdown • {TRIP_DATA.departureDate} • {TRIP_DATA.estimatedDriveTime.replace('~', '').replace('by Train', '').trim()}</span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {timeBlocks.map((block) => (
          <div
            key={block.label}
            className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl bg-goa-card/80 backdrop-blur-md border border-white/10 shadow-glass group hover:border-goa-orange/40 transition-colors"
          >
            <div className="text-2xl sm:text-4xl md:text-5xl font-black font-display text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-slate-400 group-hover:from-white group-hover:to-goa-orange transition-colors">
              {String(block.value).padStart(2, '0')}
            </div>
            <div className="text-[10px] sm:text-xs font-bold tracking-wider text-slate-400 mt-1 uppercase">
              {block.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

