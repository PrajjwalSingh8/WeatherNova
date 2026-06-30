import { Outlet } from 'react-router';
import { Header } from '@/components/layout/header';
import { useOnlineStatus } from '@/hooks/use-online-status';

export function AppLayout() {
  const online = useOnlineStatus();
  return (
    <div className="min-h-screen">
      {!online && (
        <div
          role="status"
          className="bg-amber-400 px-4 py-1.5 text-center text-xs font-medium text-amber-950"
        >
          You’re offline. Showing the latest weather saved on this device.
        </div>
      )}
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="container py-10 text-center text-xs text-muted-foreground">
        Weather data by Open-Meteo · WeatherNova
      </footer>
    </div>
  );
}
