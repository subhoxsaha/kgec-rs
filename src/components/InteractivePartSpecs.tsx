import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Crosshair, Eye, EyeOff, Sparkles } from 'lucide-react';
import { PartAnnotation } from '../types';

interface InteractivePartSpecsProps {
  imageUrl: string;
  imageAlt: string;
  annotations: PartAnnotation[];
}

const getCurvePath = (lx: number, ly: number, tx: number, ty: number) => {
  const dx = tx - lx;
  const dy = ty - ly;
  const mx = (lx + tx) / 2;
  const my = (ly + ty) / 2;
  // Gentle perpendicular curve offset for a clean pointer arc
  const cx = mx - dy * 0.14;
  const cy = my + dx * 0.14;
  return `M ${lx} ${ly} Q ${cx} ${cy} ${tx} ${ty}`;
};

export const InteractivePartSpecs: React.FC<InteractivePartSpecsProps> = ({
  imageUrl,
  imageAlt,
  annotations,
}) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    setIsRevealed(false);
    setActiveId(null);
  }, [imageUrl, annotations]);

  if (!annotations || annotations.length === 0) return null;

  const activePart = annotations.find((a) => a.id === activeId) || null;

  const handleToggleReveal = () => {
    setIsRevealed((prev) => {
      const next = !prev;
      if (!next) {
        setActiveId(null);
      }
      return next;
    });
  };

  return (
    <div className="space-y-3">
      {/* Section Header & Toggle Button */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-800 dark:text-emerald-300 font-bold">
          <Crosshair className="w-4 h-4" />
          <span>Interactive Part Specifications</span>
        </div>

        <button
          type="button"
          onClick={handleToggleReveal}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-semibold border transition-all duration-200 cursor-pointer active:scale-95 ${
            isRevealed
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs hover:bg-emerald-700'
              : 'bg-white dark:bg-[#1E2E1D] text-[#1F2B1D] dark:text-[#E2EBE0] border-[#243324]/15 dark:border-white/15 hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-300'
          }`}
        >
          {isRevealed ? (
            <>
              <EyeOff className="w-3.5 h-3.5" />
              <span>Hide Labels</span>
            </>
          ) : (
            <>
              <Eye className="w-3.5 h-3.5" />
              <span>Show Part Labels</span>
            </>
          )}
        </button>
      </div>

      {/* Annotated Image Stage */}
      <div
        onClick={() => {
          if (!isRevealed) setIsRevealed(true);
        }}
        className={`relative w-full overflow-hidden rounded-2xl border border-[#243324]/15 dark:border-white/15 bg-[#F5F2EB] dark:bg-[#121C11] shadow-inner select-none ${
          !isRevealed ? 'cursor-pointer group' : ''
        }`}
      >
        <div className="relative w-full">
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full h-auto block object-contain"
          />

          {/* Subtle dark scrim when revealed for higher contrast */}
          <motion.div
            initial={false}
            animate={{ opacity: isRevealed ? 0.2 : 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 bg-black pointer-events-none"
          />

          {/* Prompt pill before first click */}
          <AnimatePresence>
            {!isRevealed && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/65 text-white text-[11px] sm:text-xs font-mono backdrop-blur-xs border border-white/15 shadow-lg pointer-events-none group-hover:bg-emerald-700/90 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                <span>Click to reveal part labels</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated SVG Curved Connectors (Tablet & Desktop) */}
          <AnimatePresence>
            {isRevealed && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-10"
              >
                <defs>
                  <marker
                    id="part-arrow-emerald"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="4.5"
                    markerHeight="4.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
                  </marker>
                  <marker
                    id="part-arrow-amber"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
                  </marker>
                </defs>

                {annotations.map((part, idx) => {
                  const isActive = activeId === part.id;
                  const delay = idx * 0.28 + 0.1;
                  return (
                    <motion.path
                      key={part.id}
                      d={getCurvePath(part.labelX, part.labelY, part.targetX, part.targetY)}
                      fill="none"
                      stroke={isActive ? '#fbbf24' : '#34d399'}
                      strokeWidth={isActive ? 0.75 : 0.55}
                      strokeLinecap="round"
                      markerEnd={
                        isActive ? 'url(#part-arrow-amber)' : 'url(#part-arrow-emerald)'
                      }
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.95 }}
                      exit={{ pathLength: 0, opacity: 0 }}
                      transition={{
                        pathLength: { duration: 0.45, delay, ease: 'easeOut' },
                        opacity: { duration: 0.2, delay },
                      }}
                    />
                  );
                })}
              </svg>
            )}
          </AnimatePresence>

          {/* Target Pin Dots (Desktop: glowing dots; Mobile: numbered pins) */}
          <AnimatePresence>
            {isRevealed &&
              annotations.map((part, idx) => {
                const isActive = activeId === part.id;
                const delay = idx * 0.28;
                return (
                  <motion.button
                    key={`pin-${part.id}`}
                    type="button"
                    aria-label={part.label}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveId(isActive ? null : part.id);
                    }}
                    onMouseEnter={() => setActiveId(part.id)}
                    style={{ left: `${part.targetX}%`, top: `${part.targetY}%` }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 340,
                      damping: 22,
                      delay,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer flex items-center justify-center rounded-full shadow-lg transition-colors ${
                      isActive
                        ? 'w-6 h-6 sm:w-5 sm:h-5 bg-amber-400 text-neutral-950 ring-4 ring-amber-400/40'
                        : 'w-6 h-6 sm:w-4 sm:h-4 bg-emerald-500 text-white ring-4 ring-emerald-400/35 hover:bg-amber-400 hover:text-neutral-950'
                    }`}
                  >
                    <span className="sm:hidden text-[10px] font-mono font-bold leading-none">
                      {idx + 1}
                    </span>
                    <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-white" />
                  </motion.button>
                );
              })}
          </AnimatePresence>

          {/* Positioned Label Pills (Tablet & Desktop) */}
          <AnimatePresence>
            {isRevealed &&
              annotations.map((part, idx) => {
                const isActive = activeId === part.id;
                const delay = idx * 0.28 + 0.22;
                return (
                  <motion.button
                    key={`label-${part.id}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveId(isActive ? null : part.id);
                    }}
                    onMouseEnter={() => setActiveId(part.id)}
                    style={{ left: `${part.labelX}%`, top: `${part.labelY}%` }}
                    initial={{ opacity: 0, y: 6, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.94 }}
                    transition={{ duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] }}
                    className={`hidden sm:inline-flex items-center gap-1.5 absolute -translate-x-1/2 -translate-y-1/2 z-30 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold whitespace-nowrap backdrop-blur-sm border shadow-md cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-amber-400 text-neutral-950 border-amber-300'
                        : 'bg-[#1F2B1D]/88 text-white border-emerald-400/50 hover:bg-emerald-700/95'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full inline-flex items-center justify-center text-[10px] font-bold ${
                        isActive ? 'bg-neutral-950 text-amber-300' : 'bg-emerald-500 text-white'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{part.label}</span>
                  </motion.button>
                );
              })}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Numbered Parts List (Gradually revealed below image) */}
      <AnimatePresence>
        {isRevealed && (
          <div className="grid grid-cols-1 gap-2 sm:hidden">
            {annotations.map((part, idx) => {
              const isActive = activeId === part.id;
              return (
                <motion.button
                  key={`mobile-${part.id}`}
                  type="button"
                  onClick={() => setActiveId(isActive ? null : part.id)}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.25, delay: idx * 0.16 }}
                  className={`text-left p-2.5 rounded-xl border text-xs font-mono transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/15 border-amber-500/40 text-[#1F2B1D] dark:text-white'
                      : 'bg-white dark:bg-[#1E2E1D] border-[#243324]/10 dark:border-white/10 text-[#3D4F38] dark:text-[#D9E5D6]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <span
                      className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        isActive
                          ? 'bg-amber-400 text-neutral-950'
                          : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{part.label}</span>
                  </div>
                  <p className="mt-1 pl-7 text-[11px] font-light text-[#4A5D44] dark:text-[#CBD7C7]">
                    {part.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Active Part Info Strip */}
      <AnimatePresence mode="wait">
        {isRevealed && activePart && (
          <motion.div
            key={activePart.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="hidden sm:flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs"
          >
            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-neutral-950 font-mono font-bold text-[10px] shrink-0">
              {activePart.label}
            </span>
            <p className="text-[#3D4F38] dark:text-[#E2EBE0] leading-relaxed">
              {activePart.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
