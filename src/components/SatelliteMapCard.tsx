import { buildGoogleMapsLinks } from '../data/kibarnesiaData';

interface SatelliteMapCardProps {
  title: string;
  address: string;
  isHeadquarters?: boolean;
  heightClassName?: string;
}

/**
 * Interactive Google Maps satellite preview card with direct links to open
 * Google Maps or launch turn-by-turn directions.
 */
export function SatelliteMapCard({
  title,
  address,
  isHeadquarters = true,
  heightClassName = 'h-44',
}: SatelliteMapCardProps) {
  const { mapsUrl, directionsUrl, satelliteEmbedUrl, badgeLabel } = buildGoogleMapsLinks(address, isHeadquarters);

  return (
    <div className="rounded-2xl border border-outline bg-surface-paper overflow-hidden flex flex-col shadow-2xs">
      <div className="px-3.5 py-2.5 border-b border-outline bg-surface flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined text-[16px] text-primary-ink shrink-0" aria-hidden="true">
            satellite_alt
          </span>
          <span className="font-headline text-label-sm text-on-surface truncate">{title}</span>
        </div>
        <span className="font-mono text-[11px] text-ink-muted truncate shrink-0">{badgeLabel}</span>
      </div>

      <div className={`relative w-full ${heightClassName} bg-editorial-dark/20`}>
        <iframe
          title={`Peta Satelit Google Maps — ${title}`}
          src={satelliteEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="w-full h-full border-0 block"
        />
      </div>

      <div className="px-3.5 py-2.5 border-t border-outline bg-surface flex flex-wrap items-center justify-between gap-2">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-headline text-label-sm transition-colors"
        >
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
            map
          </span>
          <span>Buka Google Maps</span>
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            arrow_outward
          </span>
        </a>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-paper border border-outline text-ink-secondary hover:text-primary-ink hover:border-primary-ink/50 font-headline text-label-sm transition-colors"
        >
          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
            directions
          </span>
          <span>Petunjuk Rute</span>
        </a>
      </div>
    </div>
  );
}
