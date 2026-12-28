import { Heart, MailOpen } from 'lucide-react';
import { BIRTHDAY_MEMORIES } from '../data/memories';
import { EnvelopePhase, computeFanTransform } from '../utils/birthdayState';

interface EnvelopeStageProps {
  phase: EnvelopePhase;
  onOpen: () => void;
}

const FAN_PHOTOS = BIRTHDAY_MEMORIES.filter((m) => m.featuredInFan);

export function EnvelopeStage({ phase, onOpen }: EnvelopeStageProps) {
  const isOpening = phase === 'opening';

  return (
    <section
      aria-label="Sobre de feliz cumpleaños"
      className="relative z-10 flex min-h-[calc(100vh-4.5rem)] w-full flex-col items-center justify-center px-5 pb-12 pt-6 sm:px-8"
    >
      {/* Delicate celebratory garland SVG */}
      <div className="pointer-events-none mb-5 w-full max-w-md opacity-85" aria-hidden="true">
        <svg viewBox="0 0 420 42" className="w-full" fill="none">
          <path
            d="M 8 8 Q 210 38 412 8"
            stroke="#C9963B"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <polygon points="56,14 68,16 60,30" fill="#B83B5E" fillOpacity="0.72" />
          <polygon points="108,21 120,22 113,36" fill="#E8C984" fillOpacity="0.9" />
          <polygon points="160,25 172,26 165,39" fill="#D97B8D" fillOpacity="0.78" />
          <polygon points="204,26 216,26 210,40" fill="#C9963B" fillOpacity="0.88" />
          <polygon points="248,26 260,25 255,39" fill="#B83B5E" fillOpacity="0.72" />
          <polygon points="300,22 312,21 307,36" fill="#E8C984" fillOpacity="0.9" />
          <polygon points="352,16 364,14 360,30" fill="#D97B8D" fillOpacity="0.78" />
        </svg>
      </div>

      {/* Header copy */}
      <div
        className={`mb-10 max-w-xl text-center transition-all duration-700 sm:mb-14 ${
          isOpening ? 'translate-y-[-10px] opacity-40' : 'opacity-100'
        }`}
      >
        <p className="mb-2 text-xs font-medium tracking-wider text-[#B83B5E]">
          Una tarjeta para ti
        </p>
        <h1 className="font-display text-[clamp(2.4rem,6vw,4rem)] font-semibold leading-[1.08] tracking-tight text-[#2B1F24]">
          ¡Feliz Cumpleaños!
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#6E5A5E]">
          Abre el sobre para ver unas fotos y un mensaje que te dejé.
        </p>
      </div>

      {/* Interactive 3D Envelope Assembly */}
      <div
        className={`envelope-scene relative mx-auto w-full max-w-[340px] sm:max-w-[440px] ${
          phase === 'sealed' ? 'animate-gentle-float' : ''
        }`}
      >
        <div className="relative h-[226px] w-full sm:h-[288px]">
          {/* Soft ambient shadow under envelope */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-full bg-[#4A3237]/12 blur-xl"
          />

          {/* Envelope Back Interior */}
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-xl bg-[#D9BC9E] shadow-[0_18px_45px_rgba(74,50,55,0.16)]"
          >
            {/* Subtle interior pattern */}
            <div className="h-full w-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,250,242,0.45),transparent_70%)]" />
          </div>

          {/* Fanned Keepsake Photos rising from inside the envelope */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-2 flex justify-center"
            style={{ zIndex: isOpening ? 25 : 8 }}
          >
            {FAN_PHOTOS.map((photo, index) => {
              const t = computeFanTransform(index, FAN_PHOTOS.length, isOpening ? 'opening' : 'sealed');
              return (
                <div
                  key={photo.id}
                  className="photo-eject absolute w-[96px] rounded-md bg-white p-1.5 pb-4 shadow-[0_12px_28px_rgba(43,31,36,0.2)] sm:w-[126px] sm:p-2 sm:pb-5"
                  style={{
                    transform: `translate(${t.translateX * (typeof window !== 'undefined' && window.innerWidth < 640 ? 0.65 : 1)}px, ${t.translateY}px) rotate(${t.rotate}deg) scale(${t.scale})`,
                    opacity: isOpening ? 1 : 0.88,
                    zIndex: t.zIndex,
                    transitionDelay: isOpening ? `${180 + index * 95}ms` : '0ms',
                  }}
                >
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#F3E3D3]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: photo.objectPosition ?? 'center' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Inner folded letter sheet peeking up on open */}
          <div
            aria-hidden="true"
            className="envelope-letter-preview stationery-paper absolute inset-x-5 bottom-3 top-4 rounded-lg border border-[#E6D7C7] p-4 shadow-md sm:inset-x-7 sm:p-6"
            style={{
              zIndex: isOpening ? 22 : 9,
              transform: isOpening ? 'translateY(-64px) scale(1.01)' : 'translateY(8px)',
              opacity: isOpening ? 1 : 0.94,
              transitionDelay: isOpening ? '240ms' : '0ms',
            }}
          >
            <div className="flex h-full flex-col items-center justify-start pt-2 text-center">
              <span className="font-display text-sm italic text-[#B83B5E] sm:text-base">
                Para ti, en tu día
              </span>
              <div className="mt-3 h-[1px] w-16 bg-[#C9963B]/45" />
              <div className="mt-3 space-y-1.5 w-3/4">
                <div className="mx-auto h-1.5 w-full rounded-full bg-[#E6D7C7]/70" />
                <div className="mx-auto h-1.5 w-5/6 rounded-full bg-[#E6D7C7]/60" />
                <div className="mx-auto h-1.5 w-4/6 rounded-full bg-[#E6D7C7]/50" />
              </div>
            </div>
          </div>

          {/* Envelope Front Folded Pocket (Left, Right, Bottom triangles) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 440 288"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full rounded-xl"
            style={{ zIndex: 30 }}
          >
            {/* Left flap */}
            <polygon points="0,0 228,148 0,288" fill="#EFE0CF" />
            {/* Right flap */}
            <polygon points="440,0 212,148 440,288" fill="#EAD7C3" />
            {/* Bottom flap */}
            <polygon points="0,288 220,136 440,288" fill="#F6EADE" />
            {/* Delicate crisp fold lines */}
            <line x1="0" y1="288" x2="220" y2="136" stroke="#DEC5AB" strokeWidth="1" />
            <line x1="440" y1="288" x2="220" y2="136" stroke="#DEC5AB" strokeWidth="1" />
          </svg>

          {/* Subtle gold hairline frame on front pocket */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl border border-[#DFC7AE]/80"
            style={{ zIndex: 31 }}
          />

          {/* Hinged Top Triangular Flap (3D rotateX on open) */}
          <div
            aria-hidden="true"
            className={`envelope-flap absolute inset-x-0 top-0 h-[156px] sm:h-[192px] ${
              isOpening ? 'is-open' : ''
            }`}
            style={{ zIndex: isOpening ? 5 : 35 }}
          >
            <svg
              viewBox="0 0 440 192"
              preserveAspectRatio="none"
              className="h-full w-full drop-shadow-[0_6px_12px_rgba(74,50,55,0.14)]"
            >
              <polygon points="0,0 440,0 220,168" fill="#F3E3D3" stroke="#DEC5AB" strokeWidth="1" />
            </svg>
          </div>

          {/* Clickable Wax Seal Overlay Button */}
          <button
            type="button"
            onClick={onOpen}
            disabled={isOpening}
            aria-label="Abrir sobre de feliz cumpleaños"
            data-testid="envelope-seal-button"
            className={`group absolute left-1/2 top-[57%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#E8C984]/80 bg-[#B83B5E] text-white shadow-[0_8px_22px_rgba(184,59,94,0.42)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9963B]/50 sm:h-20 sm:w-20 ${
              isOpening
                ? 'pointer-events-none scale-75 opacity-0'
                : 'hover:scale-105 hover:bg-[#A23051] active:scale-95'
            }`}
            style={{ zIndex: 45 }}
          >
            <span
              aria-hidden="true"
              className="animate-seal-ring absolute inset-0 rounded-full border-2 border-[#B83B5E]"
            />
            <Heart className="h-7 w-7 fill-[#FCF8F2]/90 text-[#FCF8F2] transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8" />
          </button>
        </div>
      </div>

      {/* Clear primary CTA button below envelope */}
      <div className="mt-12 flex flex-col items-center gap-3 sm:mt-14">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          data-testid="open-envelope-cta"
          className={`inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full bg-[#B83B5E] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(184,59,94,0.28)] transition-all duration-200 hover:bg-[#942B49] hover:shadow-[0_12px_30px_rgba(184,59,94,0.36)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9963B]/45 ${
            isOpening ? 'pointer-events-none opacity-65' : ''
          }`}
        >
          <MailOpen className="h-4 w-4 shrink-0" />
          <span>{isOpening ? 'Abriendo…' : 'Abrir sobre'}</span>
        </button>
        <p className="text-xs text-[#6E5A5E]">
          Toca el sello o el botón para abrir y escuchar la canción
        </p>
      </div>
    </section>
  );
}
