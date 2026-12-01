import { BookOpen, Radio, Hammer, Archive } from 'lucide-react';
import PortalCard from './PortalCard';

interface PortalGridProps {
  onPortalClick: (portalName: string) => void;
}

const portals: Array<{
  id: string;
  title: string;
  description: string;
  icon: typeof BookOpen;
  image: string;
  gradient: string;
  glowColor: 'primary' | 'accent';
}> = [
  {
    id: 'freedom-ledger',
    title: 'Freedom Ledger',
    description: 'NFT Marketplace',
    icon: BookOpen,
    image: '/assets/generated/ledger-icon.dim_200x200.png',
    gradient: 'from-accent/20 to-primary/20',
    glowColor: 'accent',
  },
  {
    id: 'echo-chamber',
    title: 'The Echo Chamber',
    description: "Creator's Portal",
    icon: Radio,
    image: '/assets/generated/echo-chamber-icon.dim_200x200.png',
    gradient: 'from-primary/20 to-secondary/20',
    glowColor: 'primary',
  },
  {
    id: 'forge',
    title: 'The Forge',
    description: 'Mission NFT Minting',
    icon: Hammer,
    image: '/assets/generated/forge-icon.dim_200x200.png',
    gradient: 'from-accent/20 to-primary/20',
    glowColor: 'accent',
  },
  {
    id: 'archive',
    title: 'The Archive of Liberation',
    description: 'NFT Analytics',
    icon: Archive,
    image: '/assets/generated/archive-icon.dim_200x200.png',
    gradient: 'from-secondary/20 to-accent/20',
    glowColor: 'primary',
  },
];

export default function PortalGrid({ onPortalClick }: PortalGridProps) {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="flex flex-col items-center gap-6 md:gap-8 lg:gap-10">
        {/* First row - 2 cards centered */}
        <div className="w-full flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-10 w-full max-w-4xl px-4 sm:px-0">
            {portals.slice(0, 2).map((portal) => (
              <PortalCard
                key={portal.id}
                {...portal}
                onClick={() => onPortalClick(portal.title)}
              />
            ))}
          </div>
        </div>

        {/* Second row - 2 cards centered */}
        <div className="w-full flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-10 w-full max-w-4xl px-4 sm:px-0">
            {portals.slice(2, 4).map((portal) => (
              <PortalCard
                key={portal.id}
                {...portal}
                onClick={() => onPortalClick(portal.title)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
