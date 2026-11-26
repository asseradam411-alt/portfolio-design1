import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { slugifyFilename, type PhotoItem } from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface PhotoLightboxProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  const activePhoto = activeIndex !== null ? photos[activeIndex] ?? null : null;

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto, onClose, onNavigate]);

  if (!activePhoto || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-photo-title"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0C]/95 text-white p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="font-mono text-xs tabular-nums text-zinc-300">
          Frame {activeIndex + 1} / {photos.length} · {activePhoto.location}
        </div>
        <div className="flex items-center gap-2">
          <a
            href={activePhoto.imageUrl}
            download={`${slugifyFilename(activePhoto.title)}.jpg`}
            aria-label={`Download ${activePhoto.title}`}
            className="inline-flex items-center gap-1.5 px-3 h-10 rounded-lg bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo lightbox"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Photo + Side Controls */}
      <div
        className="max-w-6xl w-full mx-auto my-auto flex items-center justify-between gap-4 py-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onNavigate('prev')}
          aria-label="Previous photo"
          className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex-1 max-h-[68vh] flex items-center justify-center overflow-hidden rounded-xl bg-black/40">
          <ResilientImage
            src={activePhoto.imageUrl}
            alt={activePhoto.title}
            fallbackTitle={activePhoto.title}
            className="max-h-[68vh] w-auto max-w-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={() => onNavigate('next')}
          aria-label="Next photo"
          className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Caption & EXIF */}
      <div
        className="max-w-6xl w-full mx-auto border-t border-white/15 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h2 id="lightbox-photo-title" className="font-display text-xl font-semibold">
            {activePhoto.title}
          </h2>
          <p className="mt-1 text-sm text-zinc-300 max-w-2xl">
            {activePhoto.caption}
          </p>
        </div>
        <p className="font-mono text-xs text-zinc-400 shrink-0">
          {activePhoto.exif}
        </p>
      </div>
    </div>
  );
}
