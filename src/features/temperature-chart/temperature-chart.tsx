import { memo, useMemo } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '@/components/ui/card';
import type { WeatherApiResponse } from '@/types/weather';
import { formatHour } from '@/utils/format';

function TemperatureChartComponent({
  weather,
}: {
  weather: WeatherApiResponse;
}) {
  const startIndex = Math.max(
    0,
    weather.hourly.time.findIndex((time) => time >= weather.current.time),
  );
  const data = useMemo(
    () =>
      weather.hourly.time
        .slice(startIndex, startIndex + 24)
        .map((time, offset) => ({
          time: formatHour(time, weather.timezone),
          temperature: weather.hourly.temperature_2m[startIndex + offset],
          feelsLike: weather.hourly.apparent_temperature[startIndex + offset],
        })),
    [startIndex, weather],
  );

  return (
    <section aria-labelledby="trend-heading">
      <p className="section-kicker">Temperature trend</p>
      <h2 id="trend-heading" className="section-title mb-4">
        Day curve
      </h2>
      <Card className="h-[320px] rounded-3xl px-2 pb-3 pt-6 sm:px-5">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 8, left: -22, bottom: 0 }}
          >
            <defs>
              <linearGradient id="temperatureFill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--primary))"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke="hsl(var(--border))"
              strokeDasharray="4 8"
            />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
              interval={3}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
              tickFormatter={(value: number) => `${value}°`}
              domain={['dataMin - 3', 'dataMax + 3']}
            />
            <Tooltip
              cursor={{ stroke: 'hsl(var(--primary))', strokeDasharray: '3 5' }}
              contentStyle={{
                borderRadius: 16,
                border: '1px solid hsl(var(--border))',
                background: 'hsl(var(--card))',
                color: 'hsl(var(--foreground))',
              }}
              formatter={(value) => [`${String(value)}°`, 'Temperature']}
            />
            <Area
              type="monotone"
              dataKey="temperature"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              fill="url(#temperatureFill)"
              activeDot={{ r: 5, strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </section>
  );
}

export const TemperatureChart = memo(TemperatureChartComponent);
