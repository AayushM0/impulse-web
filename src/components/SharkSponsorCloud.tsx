import { ArrowUpRight, Award, Gift, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SponsorItem {
  id: string;
  name: string;
  role: string;
  logoSrc: string;
  href?: string;
  accent: 'blue' | 'pink' | 'violet' | 'amber';
}

const POWERED_BY_PARTNER: SponsorItem = {
  id: 'unstop',
  name: 'Unstop',
  role: 'Powered By · Platform Partner',
  logoSrc: '/images/sponsors/unstop.svg',
  href: 'https://unstop.com',
  accent: 'blue',
};

const ECOSYSTEM_SPONSORS: SponsorItem[] = [
  {
    id: 'prune',
    name: 'Prune',
    role: 'Ecosystem / Track Partner',
    logoSrc: '/images/sponsors/prune.png',
    href: 'https://www.withprune.com',
    accent: 'pink',
  },
  {
    id: 'dot-xyz',
    name: 'domain .xyz',
    role: 'Domain Partner',
    logoSrc: '/images/sponsors/xyz.svg',
    accent: 'violet',
  },
];

const INKIND_SPONSORS: SponsorItem[] = [
  {
    id: 'codecrafters',
    name: 'CodeCrafters',
    role: 'In-Kind Sponsor',
    logoSrc: '/images/sponsors/codecrafters.svg',
    href: 'https://codecrafters.io',
    accent: 'blue',
  },
  {
    id: 'cobuild',
    name: 'CoBuild',
    role: 'In-Kind Sponsor',
    logoSrc: '/images/sponsors/cobuild.jpg',
    accent: 'amber',
  },
];

const ACCENT_RING: Record<SponsorItem['accent'], string> = {
  blue: 'hover:border-[#60A5FA]/50 hover:shadow-[0_8px_28px_rgba(37,99,235,0.18)]',
  pink: 'hover:border-[#F472B6]/50 hover:shadow-[0_8px_28px_rgba(236,72,153,0.18)]',
  violet: 'hover:border-[#A78BFA]/50 hover:shadow-[0_8px_28px_rgba(139,92,246,0.18)]',
  amber: 'hover:border-[#FBBF24]/50 hover:shadow-[0_8px_28px_rgba(251,191,36,0.16)]',
};

function SponsorCard({
  item,
  featured = false,
}: {
  item: SponsorItem;
  featured?: boolean;
}) {
  const baseClass = `group relative flex flex-col items-center justify-center text-center rounded-xl border border-[#1E2A44] bg-[#0E1626] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
    ACCENT_RING[item.accent]
  } ${featured ? 'p-6 min-h-[176px] w-full' : 'p-4 min-h-[150px]'}`;

  const inner = (
    <>
      <div
        className={`mb-3 flex items-center justify-center rounded-xl bg-white/95 shadow-sm transition-transform duration-200 group-hover:scale-105 ${
          featured ? 'w-16 h-16 p-2.5' : 'w-14 h-14 p-2'
        }`}
      >
        <img
          src={item.logoSrc}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex items-center gap-1 text-sm font-semibold text-[#F2F6FF] tracking-tight">
        <span>{item.name}</span>
        {item.href && (
          <ArrowUpRight
            className="w-3.5 h-3.5 text-[#60A5FA] opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            aria-hidden="true"
          />
        )}
      </div>
      <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#93C5FD]">
        {item.role}
      </span>
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.name} — ${item.role} (opens in new tab)`}
        className={baseClass}
      >
        {inner}
      </a>
    );
  }

  return <div className={baseClass}>{inner}</div>;
}

export default function SharkSponsorCloud() {
  return (
    <div className="w-full">
      {/* Utility Header Row */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9AA8C2]">
          OUR SPONSORS
        </span>
        <Link
          to="/community#community-connect-title"
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA] hover:text-[#F472B6] transition-colors"
        >
          BECOME A SPONSOR <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Elevated Obsidian Tiered Cloud */}
      <div className="rounded-[20px] border border-[#1E2A44] bg-[#0A101E] p-5 sm:p-7 shadow-[0_18px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Tier 1: Powered By */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span>Powered By</span>
            </div>
            <SponsorCard item={POWERED_BY_PARTNER} featured />
          </div>

          {/* Tier 2: Ecosystem & Domain Partners */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Award className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
              <span>Ecosystem &amp; Domain Partners</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ECOSYSTEM_SPONSORS.map((item) => (
                <SponsorCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Tier 3: In-Kind Sponsors */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Gift className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>In-Kind Sponsors</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {INKIND_SPONSORS.map((item) => (
                <SponsorCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
