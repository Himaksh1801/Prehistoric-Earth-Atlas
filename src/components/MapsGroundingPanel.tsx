import React, { useState } from 'react';
import {
  MapPin,
  ExternalLink,
  Search,
  LocateFixed,
  Loader2,
  Bookmark,
  Check,
  Navigation,
  Building2,
} from 'lucide-react';
import { useNotebook } from '../context/NotebookContext';

export interface GroundingPlace {
  title: string;
  uri: string;
  placeId?: string;
  reviewSnippets?: Array<{
    author?: string;
    text: string;
    uri?: string;
  }>;
}

interface MapsGroundingPanelProps {
  dinosaurId: string;
  dinosaurName: string;
  defaultQuery: string;
  latitude?: number;
  longitude?: number;
  locationLabel?: string;
  compact?: boolean;
}

function renderMarkdownSafe(markdown: string): React.ReactNode {
  const lines = markdown.split(/\r?\n/);
  return (
    <div className="space-y-1.5 text-xs text-slate-200 leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return null;
        if (line.startsWith('### ') || line.startsWith('## ') || line.startsWith('# ')) {
          return (
            <div key={idx} className="font-bold text-amber-300 pt-1">
              {line.replace(/^#{1,3}\s+/, '').replace(/\*\*/g, '')}
            </div>
          );
        }
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-amber-400 mt-0.5">•</span>
              <span>{line.slice(2).replace(/\*\*/g, '')}</span>
            </div>
          );
        }
        return <p key={idx}>{line.replace(/\*\*/g, '')}</p>;
      })}
    </div>
  );
}

export const MapsGroundingPanel: React.FC<MapsGroundingPanelProps> = ({
  dinosaurId,
  dinosaurName,
  defaultQuery,
  latitude,
  longitude,
  locationLabel,
  compact = false,
}) => {
  const { savedPlaces, saveMapPlace } = useNotebook();
  const [queryInput, setQueryInput] = useState(defaultQuery);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [answerMarkdown, setAnswerMarkdown] = useState<string>('');
  const [groundingPlaces, setGroundingPlaces] = useState<GroundingPlace[]>([]);
  const [usedUserCoords, setUsedUserCoords] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const runSearch = async (customQuery: string, lat?: number, lng?: number, isUserLocation = false) => {
    const trimmed = customQuery.trim().slice(0, 400);
    if (!trimmed) return;
    setLoading(true);
    setErrorMsg(null);
    setHasSearched(true);
    setUsedUserCoords(isUserLocation);

    try {
      const res = await fetch('/api/maps-grounding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: trimmed,
          ...(typeof lat === 'number' && typeof lng === 'number'
            ? { latitude: lat, longitude: lng }
            : {}),
        }),
      });
      const data = (await res.json()) as {
        answerMarkdown?: string;
        groundingPlaces?: GroundingPlace[];
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to look up real-world Google Maps locations.');
      }
      setAnswerMarkdown(data.answerMarkdown || '');
      setGroundingPlaces(Array.isArray(data.groundingPlaces) ? data.groundingPlaces : []);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to fetch Google Maps grounding results.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Browser geolocation is unavailable.');
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const myQuery = `Natural history museums or fossil exhibits featuring ${dinosaurName} or Mesozoic dinosaurs near my location`;
        setQueryInput(myQuery);
        void runSearch(myQuery, pos.coords.latitude, pos.coords.longitude, true);
      },
      (geoErr) => {
        setLoading(false);
        setErrorMsg(geoErr.message || 'Location permission was declined.');
      },
      { timeout: 8000 }
    );
  };

  return (
    <div
      className={`rounded-xl border border-amber-500/35 bg-[#121417]/95 ${
        compact ? 'p-3 space-y-2.5' : 'p-6 space-y-4'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-400">
            <Building2 className="w-3.5 h-3.5" />
            <span>Google Maps Grounded Museums &amp; Field Sites</span>
          </div>
          {!compact && (
            <p className="text-xs text-[#A19B8F] mt-1">
              Discover verified natural history museums, fossil parks, and geological visitor centers{locationLabel ? ` near ${locationLabel}` : ''} using live Google Maps data.
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {typeof latitude === 'number' && typeof longitude === 'number' && (
            <button
              type="button"
              disabled={loading}
              onClick={() => void runSearch(queryInput || defaultQuery, latitude, longitude, false)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-zinc-950 text-[11px] font-bold cursor-pointer disabled:opacity-50"
            >
              <Navigation className="w-3 h-3" />
              <span>Near Dig Site</span>
            </button>
          )}
          <button
            type="button"
            disabled={loading}
            onClick={handleUseMyLocation}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1A1D20] hover:bg-[#27272A] text-slate-200 border border-white/15 text-[11px] font-semibold cursor-pointer disabled:opacity-50"
          >
            <LocateFixed className="w-3 h-3 text-amber-400" />
            <span>Near Me</span>
          </button>
        </div>
      </div>

      {/* Custom Maps Search Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runSearch(queryInput, latitude, longitude, false);
        }}
        className="flex items-center gap-2"
      >
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-amber-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={queryInput}
            maxLength={400}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder={`Find fossil museums or sites for ${dinosaurName}...`}
            className="w-full bg-[#1A1D20] border border-white/15 focus:border-amber-500 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-400 outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !queryInput.trim()}
          className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-zinc-950 border border-amber-500/40 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <MapPin className="w-3.5 h-3.5" />}
          <span>Search</span>
        </button>
      </form>

      {errorMsg && (
        <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/40 text-xs text-rose-200">
          {errorMsg}
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-xs text-amber-300 py-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>
            Querying Google Maps places{usedUserCoords ? ' near your coordinates' : ''}...
          </span>
        </div>
      )}

      {!loading && hasSearched && (answerMarkdown || groundingPlaces.length > 0) && (
        <div className="space-y-3 pt-1">
          {answerMarkdown && (
            <div className="p-3 rounded-lg bg-[#1A1D20]/90 border border-white/10 max-h-48 overflow-y-auto">
              {renderMarkdownSafe(answerMarkdown)}
            </div>
          )}

          {groundingPlaces.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                Google Maps Verified Locations ({groundingPlaces.length})
              </div>
              <div className={compact ? 'space-y-1.5 max-h-52 overflow-y-auto' : 'grid grid-cols-1 md:grid-cols-2 gap-2.5'}>
                {groundingPlaces.map((place) => {
                  const isSaved = savedPlaces.some((sp) => sp.uri === place.uri);
                  const firstSnippet = place.reviewSnippets?.[0]?.text || '';
                  return (
                    <div
                      key={place.uri}
                      className="p-2.5 rounded-lg bg-[#1A1D20] border border-white/10 hover:border-amber-500/50 transition-colors space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={place.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-amber-300 hover:text-amber-200 hover:underline inline-flex items-center gap-1 min-w-0"
                        >
                          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{place.title}</span>
                          <ExternalLink className="w-3 h-3 flex-shrink-0" />
                        </a>

                        <button
                          type="button"
                          disabled={isSaved}
                          onClick={() =>
                            saveMapPlace({
                              title: place.title,
                              uri: place.uri,
                              dinosaurId,
                              dinosaurName,
                              snippet: firstSnippet,
                            })
                          }
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold inline-flex items-center gap-1 flex-shrink-0 cursor-pointer border ${
                            isSaved
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                              : 'bg-[#121417] text-slate-200 border-white/15 hover:border-amber-400'
                          }`}
                        >
                          {isSaved ? <Check className="w-3 h-3" /> : <Bookmark className="w-3 h-3" />}
                          <span>{isSaved ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>

                      {firstSnippet && (
                        <p className="text-[11px] text-slate-300 italic line-clamp-2">
                          “{firstSnippet}”
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
