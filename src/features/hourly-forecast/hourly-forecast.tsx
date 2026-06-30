import { Droplets } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { WeatherIcon } from '@/components/weather/weather-icon';
import type { WeatherApiResponse } from '@/types/weather';
import { formatHour, formatTemperature } from '@/utils/format';

export function HourlyForecast({ weather }: { weather: WeatherApiResponse }) {
  const startIndex = Math.max(
    0,
    weather.hourly.time.findIndex((time) => time >= weather.current.time),
  );
  const hours = weather.hourly.time.slice(startIndex, startIndex + 24);

  return (
    <section aria-labelledby="hourly-heading">
      <p className="section-kicker">Next 24 hours</p>
      <h2 id="hourly-heading" className="section-title mb-4">
        Hourly forecast
      </h2>
      <Card className="overflow-hidden rounded-3xl p-2">
        <div className="scrollbar-none flex snap-x gap-1 overflow-x-auto">
          {hours.map((time, offset) => {
            const index = startIndex + offset;
            const code = weather.hourly.weather_code[index] ?? 0;
            const rain = weather.hourly.precipitation_probability[index] ?? 0;
            const temp = weather.hourly.temperature_2m[index] ?? 0;
            return (
              <div
                key={time}
                className="flex min-w-[92px] snap-start flex-col items-center rounded-[1.35rem] px-3 py-4 transition hover:bg-foreground/[.05]"
              >
                <p className="text-xs font-medium text-muted-foreground">
                  {offset === 0 ? 'Now' : formatHour(time, weather.timezone)}
                </p>
                <WeatherIcon code={code} className="my-4 size-7 text-primary" />
                <p className="text-lg font-semibold">
                  {formatTemperature(temp)}
                </p>
                <p className="mt-2 flex items-center gap-1 text-[10px] text-sky-500">
                  <Droplets className="size-3" />
                  {rain}%
                </p>
              </div>
            );
          })}
        </div>
      </Card>
    </section>
  );
}
