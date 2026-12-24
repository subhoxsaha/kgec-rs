import React from 'react';
import { ExternalLink } from 'lucide-react';

const DEFAULT_LOGO =
  'https://res.cloudinary.com/dkxskaege/image/upload/v1775026905/Zyro-logo_qabb2l.png';

interface ZyroLogoButtonProps {
  href?: string;
}

export const ZyroLogoButton: React.FC<ZyroLogoButtonProps> = ({
  href = 'https://www.zyro-kgec.in/',
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit the Zyro website"
      className="flex items-center space-x-6 rounded-xl bg-black border border-emerald-500/40 px-4 py-2.5 transition-all duration-300 hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
    >
      <img src={DEFAULT_LOGO} alt="Zyro" className="h-8 w-auto object-contain" />
      <span className="text-xs sm:text-sm font-medium text-[#F4EFE6] leading-none">
        Visit Zyro website
      </span>
      <ExternalLink
        className="w-3.5 h-3.5 text-emerald-400 transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1"
      />
    </a>
  );
};