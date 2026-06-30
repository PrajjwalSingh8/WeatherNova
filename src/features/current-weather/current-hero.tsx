import { motion } from 'framer-motion';
import { Heart, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { WeatherIcon } from '@/components/weather/weather-icon';
import { useApp } from '@/hooks/use-app';
import type { Location, WeatherApiResponse } from '@/types/weather';
import { formatFullDate, formatTemperature } from '@/utils/format';
import { getWeatherCondition } from '@/utils/weather-code';

export function CurrentHero({
  location,
  weather,
}: {
  location: Location;
  weather: WeatherApiResponse;
}) {
  const { isFavourite, toggleFavourite } = useApp();
  const current = weather.current;
  const condition = getWeatherCondition(
    current.weather_code,
    current.is_day === 1,
  );
  const favourite = isFavourite(location);

  return (
    <Card className="relative min-h-[360px] overflow-hidden p-6 sm:p-8 lg:p-10">
      <div className="absolute inset-0 bg-gradient-to-br from-white/25 to-transparent dark:from-white/[.04]" />
      <div className="relative flex h-full flex-col justify-between gap-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" />
              {[location.admin1, location.country].filter(Boolean).join(', ')}
            </div>
            <h1 className="text-3xl font-semibold tracking-[-.055em] sm:text-5xl">
              {location.name}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {formatFullDate(current.time, weather.timezone)}
            </p>
          </div>
          <Button
            variant="glass"
            size="icon"
            aria-label={
              favourite ? 'Remove from favourites' : 'Add to favourites'
            }
            aria-pressed={favourite}
            onClick={() => toggleFavourite(location)}
          >
            <Heart
              className={
                favourite ? 'size-4 fill-rose-500 text-rose-500' : 'size-4'
              }
            />
          </Button>
        </div>

        <div className="flex items-end justify-between gap-5">
          <div>
            <motion.p
              key={current.temperature_2m}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[5.75rem] font-medium leading-[.8] tracking-[-.09em] sm:text-[8.5rem]"
            >
              {formatTemperature(current.temperature_2m)}
            </motion.p>
            <p className="mt-5 text-base text-muted-foreground">
              {condition.label} · Feels like{' '}
              {formatTemperature(current.apparent_temperature)}
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="animate-float text-primary"
          >
            <WeatherIcon
              code={current.weather_code}
              isDay={current.is_day === 1}
              className="size-20 stroke-[1.25] sm:size-32"
            />
          </motion.div>
        </div>
      </div>
    </Card>
  );
}
