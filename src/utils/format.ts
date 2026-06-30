export function formatTemperature(value: number, unit = '°'): string {
  return `${Math.round(value)}${unit}`;
}

export function formatTime(value: string, timezone?: string): string {
  return new Intl.DateTimeFormat('en', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone,
  }).format(new Date(value));
}

export function formatHour(value: string, timezone?: string): string {
  return new Intl.DateTimeFormat('en', {
    hour: 'numeric',
    timeZone: timezone,
  }).format(new Date(value));
}

export function formatDay(value: string, timezone?: string): string {
  return new Intl.DateTimeFormat('en', {
    weekday: 'short',
    timeZone: timezone,
  }).format(new Date(`${value}T12:00:00`));
}

export function formatFullDate(value: string, timezone?: string): string {
  return new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: timezone,
  }).format(new Date(value));
}

export function windDirection(degrees: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(degrees / 45) % 8] ?? 'N';
}

export function uvLabel(value: number): string {
  if (value < 3) return 'Low';
  if (value < 6) return 'Moderate';
  if (value < 8) return 'High';
  if (value < 11) return 'Very high';
  return 'Extreme';
}
