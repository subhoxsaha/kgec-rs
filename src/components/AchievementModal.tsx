import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Trophy, Maximize2 } from 'lucide-react';
import { OptimizedImage } from './common/OptimizedImage';
import { getProjectImageCandidates } from '../utils/teamUtils';

const DEFAULT_ACHIEVEMENT_IMAGE =
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80';

const getAchievementModalImages = (achievement: any): string[] => {
  const candidates = [
    achievement.bannerUrl,
    ...(Array.isArray(achievement.images) ? achievement.images : []),
  ];
  const images = [
    ...new Set(
      candidates
        .map((img) => (typeof img === 'string' ? img.trim() : ''))
        .filter(Boolean)
    ),
  ];
  if (images.length > 0) return images;

  const resolved = getProjectImageCandidates(achievement.id, DEFAULT_ACHIEVEMENT_IMAGE)[0];
  return [resolved || DEFAULT_ACHIEVEMENT_IMAGE];
};

const HEADING = 'font-mono text-xs font-bold uppercase tracking-wider text-[#657351] dark:text-[#A3B59E]';
const NAV_BUTTON =
  'flex items-center gap-1 rounded-full border border-amber-500/30 px-3 py-2 text-xs font-medium text-amber-700 dark:text-amber-400 cursor-pointer hover:bg-amber-500/10 disabled:opacity-30 disabled:pointer-events-none';

interface AchievementModalProps {
  achievement: any;
  allAchievements: any[];
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const LIGHTBOX_BUTTON =
  'absolute cursor-pointer rounded-full bg-white/15 p-3 text-white hover:bg-white/30';

interface LightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
  onStep?: (offset: number) => void;
}

const Lightbox: React.FC<LightboxProps> = ({ src, alt, onClose, onStep }) => {
  const ref = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onClose, onStep });
  handlers.current = { onClose, onStep };

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.querySelector('button')?.focus();

    // Capture phase, so these keys don't also reach the modal underneath
    const handleKeyDown = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.key === 'Escape') handlers.current.onClose();
      else if (e.key === 'ArrowLeft') handlers.current.onStep?.(-1);
      else if (e.key === 'ArrowRight') handlers.current.onStep?.(1);
      else if (e.key === 'Tab') {
        e.preventDefault();
        const items = Array.from(ref.current?.querySelectorAll('button') ?? []);
        const current = items.indexOf(document.activeElement as HTMLButtonElement);
        items[(current + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      opener?.focus();
    };
  }, []);

  // Portal: the modal's scale transform and overflow would otherwise clip this
  return createPortal(
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${alt} photo`}
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-black/95 p-4 sm:p-12"
    >
      <div className="relative h-full w-full">
        <OptimizedImage
          key={src}
          src={src}
          candidates={[src]}
          fallbackSrc={DEFAULT_ACHIEVEMENT_IMAGE}
          alt={alt}
          loading="eager"
          className="h-full w-full object-contain"
        />
      </div>
      <button type="button" onClick={onClose} aria-label="Close photo" className={`${LIGHTBOX_BUTTON} right-3 top-3`}>
        <X className="h-5 w-5" />
      </button>
      {onStep && (
        <>
          <button type="button" onClick={(e) => { e.stopPropagation(); onStep(-1); }} aria-label="Previous photo" className={`${LIGHTBOX_BUTTON} left-3 top-1/2 -translate-y-1/2`}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); onStep(1); }} aria-label="Next photo" className={`${LIGHTBOX_BUTTON} right-3 top-1/2 -translate-y-1/2`}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>,
    document.body
  );
};

const Gallery: React.FC<{ achievement: any }> = ({ achievement }) => {
  const images = getAchievementModalImages(achievement);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const step = (offset: number) => setActive((i) => (i + offset + images.length) % images.length);

  return (
    <div className="relative h-52 w-full shrink-0 bg-neutral-900 md:h-auto md:w-[45%]">
      <OptimizedImage
        key={images[active]}
        src={images[active]}
        candidates={[images[active]]}
        fallbackSrc={DEFAULT_ACHIEVEMENT_IMAGE}
        alt={achievement.title}
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <button
        type="button"
        onClick={() => setExpanded(true)}
        aria-label="Expand photo"
        className="absolute inset-0 flex cursor-zoom-in items-end justify-end p-3"
      >
        <span className="rounded-full bg-black/55 p-2 text-white">
          <Maximize2 className="h-4 w-4" />
        </span>
      </button>
      {expanded && (
        <Lightbox
          src={images[active]}
          alt={achievement.title}
          onClose={() => setExpanded(false)}
          onStep={images.length > 1 ? step : undefined}
        />
      )}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 rounded-full bg-black/45 px-1">
          {images.map((img, idx) => (
            <button
              key={img}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show photo ${idx + 1}`}
              aria-current={idx === active}
              className="cursor-pointer p-1.5"
            >
              <span className={`block h-1.5 rounded-full ${idx === active ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/60'}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Mounted only while open, so all hooks run in a consistent order
const ModalDialog: React.FC<Omit<AchievementModalProps, 'isOpen'>> = ({
  achievement,
  allAchievements,
  onClose,
  onPrev,
  onNext,
}) => {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const index = allAchievements.findIndex((a) => a.id === achievement.id);
  const hasPrev = index > 0;
  const hasNext = index >= 0 && index < allAchievements.length - 1;

  // Latest callbacks, without re-running the open/close effect
  const handlers = useRef({ onClose, onPrev, onNext });
  handlers.current = { onClose, onPrev, onNext };

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handlers.current.onClose();
      else if (e.key === 'ArrowLeft') handlers.current.onPrev();
      else if (e.key === 'ArrowRight') handlers.current.onNext();
      else if (e.key === 'Tab') {
        const items = Array.from(
          dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href]') ?? []
        );
        if (items.length === 0) return;
        const current = items.indexOf(document.activeElement as HTMLElement);
        const step = e.shiftKey ? -1 : 1;
        const next = current === -1 ? 0 : (current + step + items.length) % items.length;
        e.preventDefault();
        items[next].focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, []);

  const hidden = reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm md:items-center md:p-6"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="achievement-modal-title"
        initial={hidden}
        animate={{ opacity: 1, scale: 1 }}
        exit={hidden}
        transition={{ duration: 0.2 }}
        className="relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-white text-[#243324] shadow-2xl dark:bg-[#1C2C1B] dark:text-[#F4EFE6] md:h-[560px] md:max-h-[85vh] md:max-w-[900px] md:flex-row md:rounded-2xl"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-3 top-3 z-20 cursor-pointer rounded-full bg-black/50 p-2.5 text-white hover:bg-black/70"
        >
          <X className="h-5 w-5" />
        </button>

        <Gallery key={achievement.id} achievement={achievement} />

        <div className="flex min-h-0 flex-1 flex-col">
          {/* Keyed so each achievement starts scrolled to the top */}
          <div key={achievement.id} className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 md:p-8 md:pt-14">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-800 dark:text-amber-300">
              <Trophy className="h-3 w-3 shrink-0" />
              {achievement.prizePool || 'Achievement'}
            </span>

            <h2 id="achievement-modal-title" className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
              {achievement.title}
            </h2>
            <p className="font-mono text-xs text-amber-700 dark:text-amber-400 sm:text-sm">
              {achievement.duration || achievement.category}
            </p>
            <p className="text-sm font-light leading-relaxed text-[#4A5D44] dark:text-[#CBD7C7]">
              {achievement.description}
            </p>

            {achievement.rulesHighlights?.length > 0 && (
              <div className="space-y-2">
                <h3 className={HEADING}>Highlights</h3>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
                  {achievement.rulesHighlights.map((hl: string, i: number) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>
              </div>
            )}

            {achievement.specsRequirements?.length > 0 && (
              <div className="space-y-2">
                <h3 className={HEADING}>Tech stack</h3>
                <div className="flex flex-wrap gap-2">
                  {achievement.specsRequirements.map((req: string, i: number) => (
                    <span key={i} className="rounded-lg border border-amber-500/30 bg-amber-500/15 px-2.5 py-1 font-mono text-[11px] text-amber-800 dark:text-amber-300">
                      {req}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between border-t border-[#243324]/10 px-5 py-3 dark:border-white/10 md:px-8">
            <button type="button" onClick={onPrev} disabled={!hasPrev} aria-label="Previous achievement" className={NAV_BUTTON}>
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>
            <button type="button" onClick={onNext} disabled={!hasNext} aria-label="Next achievement" className={NAV_BUTTON}>
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const AchievementModal: React.FC<AchievementModalProps> = ({ isOpen, ...props }) => (
  <AnimatePresence>
    {isOpen && props.achievement && <ModalDialog key="achievement-modal" {...props} />}
  </AnimatePresence>
);