import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { WeatherBackground } from '@/components/weather/weather-background';
import { CurrentHero } from '@/features/current-weather/current-hero';
import { DailyForecast } from '@/features/daily-forecast/daily-forecast';
import { HourlyForecast } from '@/features/hourly-forecast/hourly-forecast';
import { WeatherDetails } from '@/features/weather-details/weather-details';
import { useApp } from '@/hooks/use-app';
import { useWeather } from '@/hooks/use-weather';

const TemperatureChart = lazy(() =>
  import('@/features/temperature-chart/temperature-chart').then((module) => ({
    default: module.TemperatureChart,
  })),
);

function DashboardSkeleton() {
  return (
    <div className="container space-y-8 py-7">
      <Skeleton className="h-[360px] rounded-4xl" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <Skeleton key={index} className="h-36 rounded-3xl" />
        ))}
      </div>
      <Skeleton className="h-56 rounded-3xl" />
    </div>
  );
}

export default function DashboardPage() {
  const { selectedLocation, temperatureUnit } = useApp();
  const {
    data: weather,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useWeather(selectedLocation, temperatureUnit);

  if (isLoading && !weather) return <DashboardSkeleton />;

  if (!weather) {
    return (
      <div className="container grid min-h-[65vh] place-items-center py-10">
        <Card className="max-w-lg p-8 text-center">
          <span className="mx-auto mb-5 grid size-12 place-items-center rounded-full bg-red-500/10 text-red-500">
            <AlertTriangle className="size-5" />
          </span>
          <h1 className="text-2xl font-semibold tracking-tight">
            Weather is out of reach
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {error instanceof Error
              ? error.message
              : 'Check your connection and try again in a moment.'}
          </p>
          <Button
            className="mt-6"
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            <RefreshCw
              className={isFetching ? 'size-4 animate-spin' : 'size-4'}
            />
            Try again
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <>
      <WeatherBackground
        code={weather.current.weather_code}
        isDay={weather.current.is_day === 1}
      />
      <motion.div
        key={`${selectedLocation.id}-${temperatureUnit}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="container space-y-12 py-7 sm:py-10"
      >
        {isError && (
          <div
            role="status"
            className="flex items-center justify-between gap-4 rounded-2xl border border-amber-500/20 bg-amber-400/10 px-4 py-3 text-xs text-amber-700 dark:text-amber-300"
          >
            <span>
              Live refresh failed. You’re viewing the latest saved forecast.
            </span>
            <button
              type="button"
              className="font-semibold"
              onClick={() => void refetch()}
            >
              Retry
            </button>
          </div>
        )}
        <CurrentHero location={selectedLocation} weather={weather} />
        <WeatherDetails weather={weather} />
        <HourlyForecast weather={weather} />
        <div className="grid gap-10 xl:grid-cols-[1.1fr_.9fr]">
          <Suspense fallback={<Skeleton className="h-[372px] rounded-3xl" />}>
            <TemperatureChart weather={weather} />
          </Suspense>
          <DailyForecast weather={weather} />
        </div>
      </motion.div>
    </>
  );
}
