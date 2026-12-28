import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { BIRTHDAY_MEMORIES } from './data/memories';
import { birthdayMusic } from './utils/birthdayAudio';
import {
  EnvelopePhase,
  nextEnvelopePhase,
  parseAutostart,
  wrapIndex,
} from './utils/birthdayState';
import { FestiveCanvas } from './components/FestiveCanvas';
import { EnvelopeStage } from './components/EnvelopeStage';
import { LetterAndGallery } from './components/LetterAndGallery';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [phase, setPhase] = useState<EnvelopePhase>(() =>
    typeof window !== 'undefined' && parseAutostart(window.location.search)
      ? 'opened'
      : 'sealed',
  );
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [burstToken, setBurstToken] = useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const openTimerRef = useRef<number | null>(null);
  const autoUnlockedRef = useRef(false);

  // Sync UI state with Web Audio birthday music engine
  useEffect(() => {
    const unsubscribe = birthdayMusic.subscribe(setIsMusicPlaying);

    // Attempt immediate autoplay as requested by user
    void birthdayMusic.play().then((started) => {
      if (started) {
        autoUnlockedRef.current = true;
      }
    });

    // If browser blocked unmuted autoplay, automatically unlock on first user interaction anywhere
    const unlockOnGesture = () => {
      if (autoUnlockedRef.current) return;
      autoUnlockedRef.current = true;
      void birthdayMusic.play();
    };

    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });

    return () => {
      unsubscribe();
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    setPhase((current) => {
      const next = nextEnvelopePhase(current, 'open');
      if (next !== 'opening') return current;
      return next;
    });

    // Trigger celebratory confetti burst & start Happy Birthday song automatically
    setBurstToken((n) => n + 1);
    autoUnlockedRef.current = true;
    void birthdayMusic.play();

    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }

    openTimerRef.current = window.setTimeout(() => {
      setPhase((current) => nextEnvelopePhase(current, 'complete-open'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2050);
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setActivePhotoIndex(null);
    setPhase((current) => nextEnvelopePhase(current, 'reset'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleMusic = useCallback(() => {
    autoUnlockedRef.current = true;
    void birthdayMusic.toggle();
  }, []);

  const handleCelebrate = useCallback(() => {
    setBurstToken((n) => n + 1);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  const handlePrevPhoto = useCallback(() => {
    setActivePhotoIndex((idx) =>
      idx === null ? null : wrapIndex(idx - 1, BIRTHDAY_MEMORIES.length),
    );
  }, []);

  const handleNextPhoto = useCallback(() => {
    setActivePhotoIndex((idx) =>
      idx === null ? null : wrapIndex(idx + 1, BIRTHDAY_MEMORIES.length),
    );
  }, []);

  return (
    <div
      className="festive-ambient relative min-h-screen w-full text-[#2B1F24]"
      data-envelope-phase={phase}
    >
      {/* Animated festive birthday lights + confetti layer */}
      <FestiveCanvas burstToken={burstToken} />

      {/* Minimal Top Bar */}
      <header className="relative z-20 mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            if (phase === 'opened') {
              handleReplayEnvelope();
            }
          }}
          className="whitespace-nowrap shrink-0 font-display text-lg font-semibold tracking-tight text-[#2B1F24]"
        >
          Para ti
        </a>

        <div className="flex items-center gap-3 shrink-0">
          {phase === 'opened' && (
            <a
              href="#galeria"
              className="hidden whitespace-nowrap shrink-0 text-sm font-medium text-[#6E5A5E] transition-colors hover:text-[#2B1F24] sm:inline"
            >
              Ver fotos
            </a>
          )}
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isMusicPlaying ? 'Pausar música de cumpleaños' : 'Reproducir música de cumpleaños'}
            aria-pressed={isMusicPlaying}
            data-testid="music-toggle-button"
            className="inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-[#DFC7AE] bg-white/85 px-4 text-xs font-medium text-[#2B1F24] shadow-sm backdrop-blur-sm transition-colors hover:border-[#C9963B] hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9963B]/45"
          >
            {isMusicPlaying ? (
              <Volume2 className="h-4 w-4 shrink-0 text-[#B83B5E]" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0 text-[#6E5A5E]" />
            )}
            <span>{isMusicPlaying ? 'Música activa' : 'Reproducir música'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Stage */}
      <div id="inicio" className="relative z-10">
        {phase === 'opened' ? (
          <LetterAndGallery
            onSelectPhoto={setActivePhotoIndex}
            onReplayEnvelope={handleReplayEnvelope}
            onCelebrate={handleCelebrate}
          />
        ) : (
          <EnvelopeStage phase={phase} onOpen={handleOpenEnvelope} />
        )}
      </div>

      {/* Fullscreen Photo Lightbox */}
      <LightboxModal
        photos={BIRTHDAY_MEMORIES}
        activeIndex={activePhotoIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrevPhoto}
        onNext={handleNextPhoto}
      />
    </div>
  );
}
