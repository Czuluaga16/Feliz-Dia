import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MemoryPhoto } from '../data/memories';

interface LightboxModalProps {
  photos: MemoryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const photo = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Recuerdo: ${photo.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1418]/92 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      {/* Top bar with counter & close */}
      <div
        className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-medium text-[#F6EADE]/90 tabular-nums">
          {activeIndex + 1} / {photos.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar foto"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C984]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Previous button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Foto anterior"
        className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C984] sm:left-6 sm:h-12 sm:w-12"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* Main Photo Container */}
      <div
        className="flex max-h-[84vh] w-full max-w-4xl flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex max-h-[68vh] w-full items-center justify-center overflow-hidden rounded-xl bg-black/30">
          <img
            src={photo.src}
            alt={photo.title}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
          />
        </div>
        <div className="max-w-xl text-center text-[#FCF8F2]">
          <h3 className="font-display text-xl font-semibold sm:text-2xl">
            {photo.title}
          </h3>
        </div>
      </div>

      {/* Next button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Foto siguiente"
        className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C984] sm:right-6 sm:h-12 sm:w-12"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
