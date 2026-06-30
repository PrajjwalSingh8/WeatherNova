import { Link } from 'react-router';
import { CloudOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="container grid min-h-[70vh] place-items-center text-center">
      <div>
        <CloudOff className="mx-auto mb-5 size-12 text-primary" />
        <p className="section-kicker">404</p>
        <h1 className="text-4xl font-semibold tracking-[-.05em]">
          Drifted off the map
        </h1>
        <p className="mt-3 text-muted-foreground">
          This weather front doesn’t exist.
        </p>
        <Button asChild className="mt-7">
          <Link to="/">Back to forecast</Link>
        </Button>
      </div>
    </div>
  );
}
