import React, { useState } from 'react';
import { Dinosaur } from '../types';
import { Layers } from 'lucide-react';

interface DinosaurThumbnailProps {
  dino: Dinosaur;
  className?: string;
  imageClassName?: string;
  showAnatomyBadge?: boolean;
  aspectRatio?: string;
}

export const DinosaurThumbnail: React.FC<DinosaurThumbnailProps> = ({
  dino,
  className = '',
  imageClassName = '',
  showAnatomyBadge = false,
  aspectRatio = 'aspect-[4/3]',
}) => {
  const [imgError, setImgError] = useState(false);
  const [triedHeroFallback, setTriedHeroFallback] = useState(false);

  // Compute clean image URL
  const getCleanUrl = (url: string) => {
    if (!url) return '';
    if (!url.includes('upload.wikimedia.org')) return url;
    if (url.includes('upload.wikimedia.org/wikipedia/commons/thumb/')) {
      return url.replace('/commons/thumb/', '/commons/').replace(/\/[^\/]+$/, '');
    }
    return url;
  };

  const primarySrc = getCleanUrl(dino.thumbnail);
  const fallbackSrc = getCleanUrl(dino.heroImage);

  const currentSrc = !imgError ? primarySrc : triedHeroFallback ? '' : fallbackSrc;

  const handleImageError = () => {
    if (!triedHeroFallback && fallbackSrc && fallbackSrc !== primarySrc) {
      setTriedHeroFallback(true);
      setImgError(false);
    } else {
      setImgError(true);
    }
  };

  // Dinosaur group color and crisp SVG silhouette fallback
  const getGroupDetails = () => {
    switch (dino.majorGroup) {
      case 'Theropoda':
        return {
          color: '#E05A47',
          label: 'Theropod',
          path: 'M14 26c4-2 9-3 14-8 2-2 5-8 10-10 3-1 7 0 8 2-2 1-3 2-3 4 3 1 5 2 5 4-4 1-7 1-10 0-3 4-2 8 1 11 2 2 1 5-1 6h-3l-2-4-2 4h-4l-1-6c-4 1-9 3-15 6l-7 3 4-5c3-3 5-5 6-7z',
        };
      case 'Sauropodomorpha':
        return {
          color: '#C5A059',
          label: 'Sauropod',
          path: 'M6 34c7-1 14-4 18-9 2-3 5-8 10-15 2-3 5-5 9-5 2 0 4 1 5 3-3 0-5 1-6 3-4 6-7 13-9 17 2 4 3 8 2 12h-4l-1-6h-3l-2 6h-4l1-7c-4 1-9 2-16 1z',
        };
      case 'Thyreophora':
        return {
          color: '#7E9F76',
          label: 'Armored Thyreophoran',
          path: 'M8 29c4-1 8-2 11-5 3-5 7-8 13-8 6 0 11 4 14 9l3 2-2 3h-5l-1 5h-4l-1-4h-7l-1 4h-4l-1-4c-4 1-8 1-13 0l-3-2zm13-11l3-6 4 4 3-7 4 6 3-4 2 7z',
        };
      case 'Marginocephalia':
        return {
          color: '#DFBE7B',
          label: 'Ceratopsian',
          path: 'M9 30c4-4 9-9 16-10 6-1 12 1 15 4 3-4 7-7 10-6-2 4-1 7 2 9-3 3-6 4-9 4l-1 5h-4l-1-4h-6l-1 4h-4l-1-4c-5 0-10-1-16-2z',
        };
      case 'Ornithopoda':
        return {
          color: '#68B0AB',
          label: 'Ornithopod',
          path: 'M10 30c6-2 11-5 16-9 5-4 10-6 15-8l3-5 4 2-3 6c2 2 1 4-1 5-3 1-6 1-8 2l2 6-1 6h-4l-1-5h-3l-2 5h-4l1-6c-4 1-9 2-14 1z',
        };
      case 'Pterosauria':
        return {
          color: '#88A2D8',
          label: 'Pterosaur',
          path: 'M4 18c8-3 16-1 22 4 4-6 11-11 22-12-6 5-10 10-13 15 3 2 5 4 6 6l-6-2c-3 3-7 4-11 3 1-3 0-6-3-8-5 1-10-1-17-6z',
        };
      case 'Mosasauroidea':
        return {
          color: '#4A90E2',
          label: 'Marine Mosasaur',
          path: 'M4 22l7 4c6-4 14-6 23-5 7 1 13 3 17 6l-4 2c-6-1-13-1-20 1l-4 4-2-4c-4 1-8 2-11 4l-6-4 4-4-4-4z',
        };
      default:
        return {
          color: '#C5A059',
          label: 'Mesozoic Taxon',
          path: 'M14 28c6-4 14-8 22-10 5-1 9 1 12 4-4 3-9 4-15 4-4 4-10 6-19 2z',
        };
    }
  };

  const group = getGroupDetails();

  return (
    <div className={`relative ${aspectRatio} w-full overflow-hidden bg-[#0D0D10] ${className}`}>
      {currentSrc && !imgError ? (
        <img
          src={currentSrc}
          alt={`Life reconstruction of living ${dino.name} (${dino.commonName})`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={handleImageError}
          className={`w-full h-full object-cover object-center transition-all duration-500 ${imageClassName}`}
        />
      ) : (
        /* Museum Specimen Silhouette SVG fallback */
        <div className="w-full h-full flex flex-col items-center justify-center p-5 bg-gradient-to-br from-[#1A1A1E] via-[#121215] to-[#0A0A0B] text-center select-none relative">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px]" />

          <svg
            viewBox="0 0 56 40"
            className="w-20 h-14 mb-2 relative z-10"
            aria-hidden="true"
            fill={group.color}
            fillOpacity="0.88"
          >
            <path d={group.path} />
          </svg>

          <div className="font-sans text-sm font-bold text-[#F2E7D5] tracking-wide relative z-10">
            {dino.commonName}
          </div>

          <div className="font-sans italic text-[11px] text-[#C5A059] mt-0.5 relative z-10">
            {dino.name}
          </div>

          <div className="mt-1.5 text-[10px] uppercase tracking-widest text-[#CBD5E1] relative z-10">
            {group.label} · {dino.period}
          </div>
        </div>
      )}

      {/* Paleo-habitat indicator badge */}
      {showAnatomyBadge && (
        <div className="absolute bottom-2.5 right-2.5 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-[#C5A059]/40 text-[9px] font-bold text-[#DFBE7B] tracking-wider uppercase shadow-lg">
            <span>{dino.formations[0] ? dino.formations[0].split(' ')[0] : dino.period} Habitat</span>
          </span>
        </div>
      )}
    </div>
  );
};
