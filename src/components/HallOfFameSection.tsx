import React, { useState, useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Bookmark, ChevronRight } from 'lucide-react';
import { useReportData } from '../context/ReportDataContext';
import { OptimizedImage } from './common/OptimizedImage';
import { AchievementModal } from './AchievementModal';
import { getProjectImageCandidates } from '../utils/teamUtils';

const DEFAULT_ACHIEVEMENT_FALLBACK =
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80';

const SLIDE_INTERVAL_MS = 5000;

type Achievement = NonNullable<ReturnType<typeof useReportData>['festEvents']>[number];

const getAchievementImages = (achievement: any): string[] => {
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

  const resolved = getProjectImageCandidates(achievement.id, DEFAULT_ACHIEVEMENT_FALLBACK)[0];
  return [resolved || DEFAULT_ACHIEVEMENT_FALLBACK];
};

interface AchievementCardProps {
  achievement: Achievement;
  onSelect: () => void;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ achievement, onSelect }) => {
  const images = getAchievementImages(achievement);
  const reduceMotion = useReducedMotion();
  const [slide, setSlide] = useState(0);
  const activeIndex = slide % images.length;

  useEffect(() => {
    if (reduceMotion || images.length <= 1) return;
    const timer = setInterval(() => setSlide((s) => s + 1), SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [images.length, reduceMotion]);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-amber-500/30 dark:border-amber-500/20 bg-white dark:bg-[#1E2E1D] shadow-xs transition-all duration-300 hover:border-amber-500/50 hover:shadow-xl">
      <div className="relative h-48 w-full shrink-0 overflow-hidden bg-neutral-900 sm:h-56 lg:h-60">
        {images.map((img, idx) => (
          <motion.div
            key={img}
            initial={false}
            animate={{ opacity: idx === activeIndex ? 1 : 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5 }}
            className="absolute inset-0"
          >
            <OptimizedImage
              src={img}
              candidates={[img]}
              fallbackSrc={DEFAULT_ACHIEVEMENT_FALLBACK}
              alt={idx === activeIndex ? achievement.title : ''}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
          </motion.div>
        ))}

        {images.length > 1 && (
          <div aria-hidden="true" className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/45 px-2 py-1 backdrop-blur-xs">
            {images.map((img, idx) => (
              <span
                key={img}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-3.5 bg-amber-400' : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />

        <div aria-hidden="true" className="absolute right-3.5 top-3.5 rounded-full bg-amber-600 p-1.5 text-white opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
          <Bookmark className="h-3 w-3" />
        </div>

        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-display text-xl font-medium tracking-tight !text-white drop-shadow-md sm:text-2xl">
            {achievement.title}
          </h3>
          <p className="mt-0.5 truncate font-mono text-[10px] tracking-wide !text-white drop-shadow-sm sm:text-xs">
            {achievement.category}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="line-clamp-3 text-xs font-light leading-relaxed text-[#4A5D44] dark:text-[#CBD7C7] sm:text-sm">
          {achievement.description}
        </p>
        <span className="mt-2 block truncate font-mono text-[10px] text-amber-700 dark:text-amber-400">
          {achievement.duration}
        </span>
        <div className="mt-auto pt-3.5">
          <div className="flex items-center gap-1 border-t border-[#243324]/5 pt-3 text-xs font-medium text-amber-700 dark:border-white/5 dark:text-amber-400">
            <span>View details</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>

      {/* One real button covers the whole card: clickable and keyboard accessible */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View ${achievement.title} details`}
        aria-haspopup="dialog"
        className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500"
      />
    </article>
  );
};

export const HallOfFameSection: React.FC = () => {
  const { festEvents } = useReportData();
  const [selectedId, setSelectedId] = useState<Achievement['id'] | null>(null);

  const achievements = useMemo(
    () => (festEvents || []).filter((e) => e.fest === 'WORKSHOP' && e.category === 'Achievement'),
    [festEvents]
  );

  const currentIndex = achievements.findIndex((e) => e.id === selectedId);
  const selected = currentIndex >= 0 ? achievements[currentIndex] : null;
  const isOpen = selected !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Moves to the neighbouring achievement; does nothing at either end
  const step = (offset: number) => {
    const target = achievements[currentIndex + offset];
    if (target) setSelectedId(target.id);
  };

  // Early return must stay below all hooks
  if (achievements.length === 0) return null;

  return (
    <section
      id="hall-of-fame-section"
      className="relative bg-[#FBF9F5] px-4 pb-12 pt-6 text-[#243324] transition-colors duration-300 dark:bg-[#131D12] dark:text-[#F4EFE6] sm:px-6 sm:pb-16 sm:pt-8 lg:px-8 lg:pb-20 lg:pt-10"
    >
      <div className="mx-auto w-full max-w-6xl space-y-10">
        <header className="text-center">
          <div className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <Bookmark aria-hidden="true" className="h-4 w-4" />
            <span>Hall of Fame</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-normal leading-tight text-[#1F2B1D] dark:text-[#F4EFE6] sm:text-3xl">
            Society Achievements
          </h2>
          <p className="mt-3 text-xs font-light text-[#4A5D44] dark:text-[#CBD7C7] sm:text-sm">
            National podiums, regional accolades, and innovation honors earned by KGEC Robotics Society across competitive arenas.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              onSelect={() => setSelectedId(achievement.id)}
            />
          ))}
        </div>

        <AchievementModal
          achievement={selected}
          allAchievements={achievements}
          isOpen={isOpen}
          onClose={() => setSelectedId(null)}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      </div>
    </section>
  );
};