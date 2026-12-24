content = r"""import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { useReportData } from '../context/ReportDataContext';
import { OptimizedImage } from './common/OptimizedImage';
import { AchievementModal } from './AchievementModal';
import { getProjectImageCandidates } from '../utils/teamUtils';

const DEFAULT_ACHIEVEMENT_FALLBACK =
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80';

const getAchievementImages = (ws: any): string[] => {
  const list: string[] = [];
  const mainImg = ws.bannerUrl?.trim();
  if (mainImg) list.push(mainImg);
  if (Array.isArray(ws.images)) {
    ws.images.forEach((img: any) => {
      const trimmed = typeof img === 'string' ? img.trim() : '';
      if (trimmed && !list.includes(trimmed)) list.push(trimmed);
    });
  }
  if (list.length === 0) {
    const resolved = getProjectImageCandidates(ws.id, DEFAULT_ACHIEVEMENT_FALLBACK)[0];
    if (resolved) list.push(resolved);
  }
  return list;
};

export const HallOfFameSection: React.FC = () => {
  const { festEvents } = useReportData();

  const achievementWorkshops = useMemo(
    () => (festEvents || []).filter((e) => e.fest === 'WORKSHOP' && e.category === 'Achievement'),
    [festEvents]
  );

  if (achievementWorkshops.length === 0) return null;

  const [selectedAchievement, setSelectedAchievement] = useState<any>(null);

  useEffect(() => {
    if (!selectedAchievement) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedAchievement]);

  const currentIndex = achievementWorkshops.findIndex((e) => e.id === selectedAchievement?.id);
  const prevAchievement =
    currentIndex > 0 ? achievementWorkshops[currentIndex - 1] : achievementWorkshops[achievementWorkshops.length - 1];
  const nextAchievement =
    currentIndex < achievementWorkshops.length - 1 ? achievementWorkshops[currentIndex + 1] : achievementWorkshops[0];

"""

with open(r'C:\Users\sapta\OneDrive\Documents\kgec-rs-main (2)\kgec-rs-main\src\components\HallOfFameSection.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print('Part 1 written')
"""