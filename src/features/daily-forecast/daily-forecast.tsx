import { Droplets } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { WeatherIcon } from '@/components/weather/weather-icon';
import type { WeatherApiResponse } from '@/types/weather';
import { formatDay, formatTemperature } from '@/utils/format';
import { getWeatherCondition } from '@/utils/weather-code';

export function DailyForecast({ weather }: { weather: WeatherApiResponse }) {
  return (
    <section aria-labelledby="daily-heading">
      <p className="section-kicker">The week ahead</p>
      <h2 id="daily-heading" className="section-title mb-4">
        7-day forecast
      </h2>
      <Card className="overflow-hidden rounded-3xl px-4 py-2 sm:px-6">
        {weather.daily.time.map((date, index) => {
          const code = weather.daily.weather_code[index] ?? 0;
          return (
            <div
              key={date}
              className="grid grid-cols-[72px_1fr_auto] items-center gap-3 border-b border-border/50 py-4 last:border-0 sm:grid-cols-[100px_1fr_90px_120px]"
            >
              <p className="font-medium">
                {index === 0 ? 'Today' : formatDay(date, weather.timezone)}
              </p>
              <div className="flex items-center gap-3">
                <WeatherIcon
                  code={code}
                  className="size-6 shrink-0 text-primary"
                />
                <span className="hidden truncate text-sm text-muted-foreground sm:block">
                  {getWeatherCondition(code).label}
                </span>
              </div>
              <p className="hidden items-center gap-1 text-xs text-sky-500 sm:flex">
                <Droplets className="size-3" />
                {weather.daily.precipitation_probability_max[index] ?? 0}%
              </p>
              <p className="text-right font-medium tabular-nums">
                {formatTemperature(
                  weather.daily.temperature_2m_max[index] ?? 0,
                )}
                <span className="ml-3 text-muted-foreground">
                  {formatTemperature(
                    weather.daily.temperature_2m_min[index] ?? 0,
                  )}
                </span>
              </p>
            </div>
          );
        })}
      </Card>
    </section>
  );
}
