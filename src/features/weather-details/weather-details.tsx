import {
  Cloud,
  Compass,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  Umbrella,
  Wind,
  Zap,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { WeatherApiResponse } from '@/types/weather';
import { formatTime, uvLabel, windDirection } from '@/utils/format';

interface Metric {
  label: string;
  value: string;
  detail: string;
  icon: typeof Wind;
}

export function WeatherDetails({ weather }: { weather: WeatherApiResponse }) {
  const current = weather.current;
  const nowIndex = Math.max(
    0,
    weather.hourly.time.findIndex((time) => time >= current.time),
  );
  const visibility = weather.hourly.visibility[nowIndex] ?? 0;
  const uv =
    weather.hourly.uv_index[nowIndex] ?? weather.daily.uv_index_max[0] ?? 0;
  const rain = weather.hourly.precipitation_probability[nowIndex] ?? 0;
  const sunrise = weather.daily.sunrise[0] ?? '';
  const sunset = weather.daily.sunset[0] ?? '';
  const windUnit = weather.current_units.wind_speed_10m ?? 'km/h';

  const metrics: Metric[] = [
    {
      label: 'Feels like',
      value: `${Math.round(current.apparent_temperature)}°`,
      detail: 'Perceived temperature',
      icon: Zap,
    },
    {
      label: 'Humidity',
      value: `${current.relative_humidity_2m}%`,
      detail: current.relative_humidity_2m > 70 ? 'Quite humid' : 'Comfortable',
      icon: Droplets,
    },
    {
      label: 'Wind',
      value: `${Math.round(current.wind_speed_10m)} ${windUnit}`,
      detail: `${windDirection(current.wind_direction_10m)} · Gusts ${Math.round(current.wind_gusts_10m)}`,
      icon: Wind,
    },
    {
      label: 'Direction',
      value: `${windDirection(current.wind_direction_10m)} ${Math.round(current.wind_direction_10m)}°`,
      detail: 'At 10 metres',
      icon: Compass,
    },
    {
      label: 'Pressure',
      value: `${Math.round(current.pressure_msl)} hPa`,
      detail: `Surface ${Math.round(current.surface_pressure)} hPa`,
      icon: Gauge,
    },
    {
      label: 'Visibility',
      value: `${(visibility / 1000).toFixed(1)} km`,
      detail: visibility >= 10_000 ? 'Excellent clarity' : 'Reduced visibility',
      icon: Eye,
    },
    {
      label: 'Cloud cover',
      value: `${current.cloud_cover}%`,
      detail: current.cloud_cover > 70 ? 'Mostly overcast' : 'Open sky',
      icon: Cloud,
    },
    {
      label: 'UV index',
      value: uv.toFixed(1),
      detail: uvLabel(uv),
      icon: Zap,
    },
    {
      label: 'Rain chance',
      value: `${rain}%`,
      detail: `${current.precipitation} mm now`,
      icon: Umbrella,
    },
    {
      label: 'Sunrise',
      value: sunrise ? formatTime(sunrise, weather.timezone) : '—',
      detail: weather.timezone_abbreviation,
      icon: Sunrise,
    },
    {
      label: 'Sunset',
      value: sunset ? formatTime(sunset, weather.timezone) : '—',
      detail: weather.timezone_abbreviation,
      icon: Sunset,
    },
  ];

  return (
    <section aria-labelledby="conditions-heading">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="section-kicker">At a glance</p>
          <h2 id="conditions-heading" className="section-title">
            Today’s conditions
          </h2>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {metrics.map(({ label, value, detail, icon: Icon }) => (
          <Card
            key={label}
            className="group rounded-3xl p-4 transition duration-300 hover:-translate-y-1 hover:border-primary/20 hover:bg-white/75 dark:hover:bg-white/[.08] sm:p-5"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                {label}
              </span>
              <span className="grid size-8 place-items-center rounded-full bg-foreground/[.06] transition group-hover:bg-primary/10 group-hover:text-primary">
                <Icon className="size-4" />
              </span>
            </div>
            <p className="truncate text-xl font-semibold tracking-[-.04em] sm:text-2xl">
              {value}
            </p>
            <p className="mt-1 truncate text-xs text-muted-foreground">
              {detail}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
