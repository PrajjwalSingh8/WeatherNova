import { motion, useReducedMotion } from 'framer-motion';
import { getWeatherCondition } from '@/utils/weather-code';

const palettes = {
  sun: ['bg-amber-300/30', 'bg-sky-300/25'],
  moon: ['bg-indigo-600/20', 'bg-cyan-800/15'],
  'cloud-sun': ['bg-sky-300/25', 'bg-violet-300/20'],
  cloud: ['bg-slate-300/25', 'bg-blue-300/15'],
  fog: ['bg-slate-300/25', 'bg-zinc-300/15'],
  drizzle: ['bg-blue-400/20', 'bg-cyan-300/15'],
  rain: ['bg-blue-600/20', 'bg-slate-400/20'],
  snow: ['bg-cyan-200/30', 'bg-indigo-200/20'],
  storm: ['bg-violet-600/25', 'bg-slate-600/20'],
} as const;

export function WeatherBackground({
  code,
  isDay,
}: {
  code: number;
  isDay: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [first, second] = palettes[getWeatherCondition(code, isDay).icon];
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <motion.div
        className={`absolute -left-40 -top-48 size-[38rem] rounded-full blur-[110px] ${first}`}
        animate={
          reduceMotion
            ? undefined
            : { x: [0, 90, 0], y: [0, 50, 0], scale: [1, 1.12, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className={`absolute -bottom-64 -right-40 size-[45rem] rounded-full blur-[130px] ${second}`}
        animate={
          reduceMotion
            ? undefined
            : { x: [0, -80, 0], y: [0, -40, 0], scale: [1, 1.15, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent_0%,hsl(var(--background)/.35)_65%)]" />
    </div>
  );
}
