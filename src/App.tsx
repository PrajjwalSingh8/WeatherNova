import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { AppLayout } from '@/layouts/app-layout';
import { Skeleton } from '@/components/ui/skeleton';

const DashboardPage = lazy(() => import('@/pages/dashboard-page'));
const NotFoundPage = lazy(() => import('@/pages/not-found-page'));

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="container py-10">
          <Skeleton className="h-[70vh] rounded-4xl" />
        </div>
      }
    >
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
