import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { getWeatherCondition } from '@/utils/weather-code';

export function WeatherIcon({
  code,
  isDay = true,
  className,
}: {
  code: number;
  isDay?: boolean;
  className?: string;
}) {
  const condition = getWeatherCondition(code, isDay);
  const props = {
    className: cn('text-current', className),
    'aria-hidden': true,
  } as const;
  const icons = {
    sun: <Sun {...props} />,
    moon: <Moon {...props} />,
    'cloud-sun': isDay ? <CloudSun {...props} /> : <CloudMoon {...props} />,
    cloud: <Cloud {...props} />,
    fog: <CloudFog {...props} />,
    drizzle: <CloudDrizzle {...props} />,
    rain: <CloudRain {...props} />,
    snow: <CloudSnow {...props} />,
    storm: <CloudLightning {...props} />,
  };
  return icons[condition.icon];
}
