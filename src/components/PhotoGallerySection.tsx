import { Maximize2 } from 'lucide-react';
import type { PhotoItem } from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface PhotoGallerySectionProps {
  photos: PhotoItem[];
  onSelectPhoto: (index: number) => void;
}

export function PhotoGallerySection({ photos, onSelectPhoto }: PhotoGallerySectionProps) {
  return (
    <section id="gallery" className="py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="pb-8 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
              Photography &amp; Visual Studies
            </p>
            <h1 className="mt-3 font-display text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              Visual Contact Sheet
            </h1>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              Documentary architecture, material boards, and behind-the-scenes studio frames captured across commissions.
            </p>
          </div>
          <span className="font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
            {photos.length} frames
          </span>
        </div>

        <div
          data-testid="photo-gallery-grid"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {photos.map((photo, index) => {
            const isHeroFrame = index === 0;
            return (
              <figure
                key={photo.id}
                className={`group bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors ${
                  isHeroFrame ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(index)}
                  aria-label={`View ${photo.title} in fullscreen lightbox`}
                  className={`relative w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#3B82F6] ${
                    isHeroFrame ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={photo.imageUrl}
                    alt={`${photo.title} — ${photo.caption}`}
                    fallbackTitle={photo.title}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                      photo.id === 'ph2' ? 'object-top' : 'object-center'
                    }`}
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/70 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <figcaption className="p-5 flex-1 flex flex-col justify-between gap-2.5">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                        {photo.title}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 shrink-0">
                        {photo.year}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                      {photo.location}
                    </p>
                    <p className="mt-2 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                  <p className="pt-2.5 border-t border-zinc-200 dark:border-zinc-800 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 truncate">
                    {photo.exif}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
