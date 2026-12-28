import { Heart, PartyPopper, RotateCcw } from 'lucide-react';
import { BIRTHDAY_LETTER, BIRTHDAY_MEMORIES, MemoryPhoto } from '../data/memories';

interface LetterAndGalleryProps {
  onSelectPhoto: (index: number) => void;
  onReplayEnvelope: () => void;
  onCelebrate: () => void;
}

const FAN_HIGHLIGHTS = BIRTHDAY_MEMORIES.filter((m) => m.featuredInFan);

function MemoryCard({
  photo,
  index,
  onSelect,
}: {
  photo: MemoryPhoto;
  index: number;
  onSelect: () => void;
}) {
  const aspectClass = 'aspect-square';

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Ver foto: ${photo.title}`}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E6D7C7] bg-white p-2.5 text-left shadow-[0_8px_24px_rgba(74,50,55,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(74,50,55,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9963B]/45"
      style={{
        animationDelay: `${Math.min(index * 60, 420)}ms`,
      }}
    >
      <div className={`relative w-full overflow-hidden rounded-lg bg-[#F3E3D3] ${aspectClass}`}>
        <img
          src={photo.src}
          alt={photo.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{ objectPosition: photo.objectPosition ?? 'center' }}
        />
      </div>
      <div className="px-1.5 pb-1.5 pt-3 text-center">
        <h3 className="font-display text-lg font-semibold leading-snug text-[#2B1F24]">
          {photo.title}
        </h3>
      </div>
    </button>
  );
}

export function LetterAndGallery({
  onSelectPhoto,
  onReplayEnvelope,
  onCelebrate,
}: LetterAndGalleryProps) {
  return (
    <main
      id="carta"
      className="animate-reveal-up relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12"
    >
      {/* Celebratory Hero Heading */}
      <header className="mx-auto max-w-2xl text-center">
        <div className="mb-4 flex justify-center" aria-hidden="true">
          <svg viewBox="0 0 280 28" className="h-7 w-64" fill="none">
            <path d="M 10 8 Q 140 26 270 8" stroke="#C9963B" strokeWidth="1.2" strokeOpacity="0.6" />
            <polygon points="56,14 66,15 60,25" fill="#B83B5E" fillOpacity="0.75" />
            <polygon points="102,18 112,18 106,27" fill="#E8C984" />
            <polygon points="135,19 145,19 140,28" fill="#C9963B" fillOpacity="0.88" />
            <polygon points="168,18 178,18 174,27" fill="#D97B8D" fillOpacity="0.8" />
            <polygon points="214,15 224,14 220,25" fill="#B83B5E" fillOpacity="0.75" />
          </svg>
        </div>
        <p className="text-xs font-medium tracking-wider text-[#B83B5E]">
          {BIRTHDAY_LETTER.eyebrow}
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.35rem,5.5vw,4rem)] font-semibold leading-[1.08] tracking-tight text-[#2B1F24]">
          {BIRTHDAY_LETTER.greeting}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#6E5A5E]">
          {BIRTHDAY_LETTER.lead}
        </p>
      </header>

      {/* Fanned Polaroid Keepsake Showcase (emerging from envelope) */}
      <section aria-label="Fotos destacadas del sobre" className="mt-10 sm:mt-14">
        <div className="mx-auto flex max-w-5xl items-end justify-center px-2 pb-6 pt-6 sm:px-4 sm:pb-8">
          {FAN_HIGHLIGHTS.map((photo, idx) => {
            const fullIndex = BIRTHDAY_MEMORIES.findIndex((m) => m.id === photo.id);
            const rotations = [-7, -3.5, 0, 3.5, 7];
            const offsets = [16, 5, 0, 5, 16];
            const rotation = rotations[idx] ?? 0;
            const translateY = offsets[idx] ?? 0;
            const isOuter = idx === 0 || idx === 4;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(fullIndex)}
                aria-label={`Ampliar recuerdo: ${photo.title}`}
                className={`${isOuter ? 'hidden sm:block' : 'block'} -mx-1.5 w-[116px] shrink-0 cursor-pointer rounded-md border border-[#E6D7C7] bg-white p-1.5 pb-3 text-left shadow-[0_14px_30px_rgba(43,31,36,0.14)] transition-all duration-300 hover:z-30 hover:-translate-y-3 hover:rotate-0 hover:scale-105 hover:shadow-[0_22px_40px_rgba(43,31,36,0.22)] focus-visible:z-30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9963B]/50 sm:mx-0 sm:w-[144px] sm:p-2 sm:pb-4 md:w-[178px]`}
                style={{
                  transform: `translateY(${translateY}px) rotate(${rotation}deg)`,
                  zIndex: idx === 2 ? 15 : 10 + (2 - Math.abs(idx - 2)),
                }}
              >
                <div className="aspect-square w-full overflow-hidden rounded-[3px] bg-[#F3E3D3]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: photo.objectPosition ?? 'center' }}
                  />
                </div>
                <p className="mt-1.5 truncate px-0.5 text-center font-display text-[10px] italic text-[#6E5A5E] sm:mt-2 sm:text-xs">
                  {photo.momentTag}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Emotional Birthday Letter Stationery Card */}
      <section aria-label="Mensaje de feliz cumpleaños" className="mx-auto mt-10 max-w-2xl sm:mt-14">
        <article className="stationery-paper relative rounded-2xl border border-[#E6D7C7] px-6 py-10 shadow-[0_16px_44px_rgba(74,50,55,0.08)] sm:px-12 sm:py-14">
          {/* Subtle top gold hairline accent */}
          <div
            aria-hidden="true"
            className="mx-auto mb-8 flex items-center justify-center gap-3 text-[#C9963B]"
          >
            <span className="h-[1px] w-12 bg-[#E6D7C7]" />
            <Heart className="h-4 w-4 fill-[#B83B5E]/15 text-[#B83B5E]" />
            <span className="h-[1px] w-12 bg-[#E6D7C7]" />
          </div>

          <h2 className="text-center font-display text-2xl font-semibold text-[#2B1F24] sm:text-3xl">
            Gracias por los buenos momentos
          </h2>

          <div className="mt-7 space-y-5 text-[15.5px] leading-[1.78] text-[#3B2C32] sm:text-[16.5px]">
            {BIRTHDAY_LETTER.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-9 border-t border-[#E6D7C7]/80 pt-7 text-center">
            <p className="font-display text-xl font-semibold text-[#B83B5E] sm:text-2xl">
              {BIRTHDAY_LETTER.closing}
            </p>
            <p className="mt-2 font-display text-base italic text-[#6E5A5E]">
              {BIRTHDAY_LETTER.signature}
            </p>
          </div>
        </article>
      </section>

      {/* Full 8-Photo Memory Gallery */}
      <section id="galeria" aria-label="Galería de recuerdos" className="mt-16 sm:mt-20">
        <div className="mb-9 flex flex-col items-center justify-between gap-3 border-b border-[#E6D7C7] pb-5 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <p className="text-xs font-medium tracking-wide text-[#B83B5E]">
              Fotos
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#2B1F24] sm:text-3xl">
              Algunos recuerdos
            </h2>
          </div>
          <p className="text-xs text-[#6E5A5E] tabular-nums">
            {BIRTHDAY_MEMORIES.length} fotos · Toca cualquiera para ampliar
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BIRTHDAY_MEMORIES.map((photo, index) => (
            <MemoryCard
              key={photo.id}
              photo={photo}
              index={index}
              onSelect={() => onSelectPhoto(index)}
            />
          ))}
        </div>
      </section>

      {/* Bottom Joy & Replay Actions */}
      <footer className="mt-16 border-t border-[#E6D7C7] pt-10 text-center">
        <p className="font-display text-xl italic text-[#2B1F24]">
          ¡Espero que tengas un excelente cumpleaños!
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onCelebrate}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#B83B5E] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(184,59,94,0.22)] transition-all duration-200 hover:bg-[#942B49] active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9963B]/45"
          >
            <PartyPopper className="h-4 w-4 shrink-0" />
            <span>Lanzar confeti</span>
          </button>
          <button
            type="button"
            onClick={onReplayEnvelope}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#DFC7AE] bg-white px-6 py-2.5 text-sm font-medium text-[#2B1F24] transition-colors duration-200 hover:border-[#C9963B] hover:bg-[#FCF8F2] active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9963B]/45"
          >
            <RotateCcw className="h-4 w-4 shrink-0" />
            <span>Volver a abrir el sobre</span>
          </button>
        </div>
      </footer>
    </main>
  );
}
