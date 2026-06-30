import { CloudSun, Monitor, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LocationSearch } from '@/components/search/location-search';
import { useApp } from '@/hooks/use-app';

export function Header() {
  const { theme, setTheme, temperatureUnit, toggleTemperatureUnit } = useApp();
  const nextTheme =
    theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
  const ThemeIcon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor;

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-background/70 backdrop-blur-2xl">
      <div className="container flex min-h-20 items-center gap-3">
        <a
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="WeatherNova home"
        >
          <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/20">
            <CloudSun className="size-5" />
          </span>
          <span className="hidden text-lg font-semibold tracking-[-.04em] lg:block">
            WeatherNova
          </span>
        </a>
        <div className="mx-auto flex-1 sm:max-w-xl">
          <LocationSearch />
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Theme: ${theme}. Switch to ${nextTheme}.`}
            title={`Theme: ${theme}`}
            onClick={() => setTheme(nextTheme)}
          >
            <ThemeIcon className="size-4" />
          </Button>
          <Button
            variant="glass"
            size="sm"
            aria-label="Toggle temperature unit"
            onClick={toggleTemperatureUnit}
          >
            °{temperatureUnit === 'celsius' ? 'C' : 'F'}
          </Button>
        </div>
      </div>
    </header>
  );
}
