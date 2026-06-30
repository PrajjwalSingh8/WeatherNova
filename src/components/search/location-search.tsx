import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { LoaderCircle, LocateFixed, MapPin, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { useApp } from '@/hooks/use-app';
import { useDebounce } from '@/hooks/use-debounce';
import { useGeolocation } from '@/hooks/use-geolocation';
import { useLocationSearch } from '@/hooks/use-weather';
import type { Location } from '@/types/weather';

const searchSchema = z.object({ query: z.string().max(80) });
type SearchForm = z.infer<typeof searchSchema>;

export function LocationSearch() {
  const { selectLocation, recentLocations, favouriteLocations } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { register, watch, setValue } = useForm<SearchForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: { query: '' },
  });
  const { ref: registerRef, ...queryField } = register('query');
  const query = watch('query');
  const debouncedQuery = useDebounce(query, 300);
  const { data = [], isFetching } = useLocationSearch(debouncedQuery);
  const { locate, isLocating, error: locationError } = useGeolocation();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (event.key === 'Escape') {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const choose = (location: Location) => {
    selectLocation(location);
    setValue('query', '');
    setOpen(false);
    inputRef.current?.blur();
  };

  const suggestions =
    query.trim().length >= 2
      ? data
      : [...favouriteLocations, ...recentLocations];
  const uniqueSuggestions = suggestions.filter(
    (item, index, all) =>
      all.findIndex((candidate) => candidate.id === item.id) === index,
  );

  return (
    <div ref={containerRef} className="relative z-30 w-full max-w-xl">
      <div className="group flex h-12 items-center gap-3 rounded-full border border-white/60 bg-white/60 px-4 shadow-sm backdrop-blur-2xl transition focus-within:border-primary/40 focus-within:shadow-glow dark:border-white/10 dark:bg-white/[.07]">
        {isFetching ? (
          <LoaderCircle className="size-4 animate-spin text-primary" />
        ) : (
          <Search className="size-4 text-muted-foreground" />
        )}
        <input
          {...queryField}
          ref={(element) => {
            registerRef(element);
            inputRef.current = element;
          }}
          type="search"
          autoComplete="off"
          aria-label="Search for a city"
          aria-expanded={open}
          placeholder="Search city or postcode…"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          onFocus={() => setOpen(true)}
        />
        {query ? (
          <button
            type="button"
            className="rounded-full p-1 text-muted-foreground hover:bg-foreground/10"
            aria-label="Clear search"
            onClick={() => setValue('query', '')}
          >
            <X className="size-4" />
          </button>
        ) : (
          <kbd className="hidden rounded-md border border-border bg-background/60 px-2 py-0.5 text-[10px] text-muted-foreground sm:block">
            /
          </kbd>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="absolute left-0 right-0 top-14 overflow-hidden rounded-3xl border border-white/60 bg-white/90 p-2 shadow-glass backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90"
          >
            <Button
              type="button"
              variant="ghost"
              className="w-full justify-start rounded-2xl"
              disabled={isLocating}
              onClick={() =>
                void locate().then((location) => location && choose(location))
              }
            >
              {isLocating ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <LocateFixed className="size-4 text-primary" />
              )}
              Use my current location
            </Button>
            {locationError && (
              <p className="px-3 py-2 text-xs text-red-500">{locationError}</p>
            )}
            {uniqueSuggestions.length > 0 && (
              <>
                <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground">
                  {query.trim().length >= 2 ? 'Places' : 'Saved & recent'}
                </p>
                <div className="max-h-72 overflow-y-auto">
                  {uniqueSuggestions.map((location) => (
                    <button
                      type="button"
                      key={location.id}
                      className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition hover:bg-foreground/[.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                      onClick={() => choose(location)}
                    >
                      <MapPin className="size-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">
                          {location.name}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {[location.admin1, location.country]
                            .filter(Boolean)
                            .join(', ')}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {query.trim().length >= 2 && !isFetching && data.length === 0 && (
              <p className="px-4 py-6 text-center text-sm text-muted-foreground">
                No matching places found.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
