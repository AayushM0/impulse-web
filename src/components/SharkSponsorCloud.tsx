import { ArrowUpRight, Award, Handshake, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SponsorItem {
  id: string;
  name: string;
  role: string;
  logoSrc: string;
  href?: string;
  accent: 'blue' | 'pink' | 'indigo' | 'violet';
}

const PLATFORM_PARTNER: SponsorItem = {
  id: 'unstop',
  name: 'Unstop',
  role: 'Platform Partner',
  logoSrc: '/images/sponsors/unstop.svg',
  href: 'https://tinyurl.com/2e22wv64',
  accent: 'blue',
};

const ECOSYSTEM_SPONSORS: SponsorItem[] = [
  {
    id: 'prune',
    name: 'Prune',
    role: 'Ecosystem & Track Partner',
    logoSrc: '/images/sponsors/prune.png',
    accent: 'pink',
  },
  {
    id: 'codecrafters',
    name: 'CodeCrafters',
    role: 'Developer Partner',
    logoSrc: '/images/sponsors/codecrafters.svg',
    accent: 'blue',
  },
  {
    id: 'dot-xyz',
    name: 'domain .xyz',
    role: 'Domain Partner',
    logoSrc: '/images/sponsors/xyz.svg',
    accent: 'violet',
  },
];

const ACCENT_RING: Record<SponsorItem['accent'], string> = {
  blue: 'hover:border-[#60A5FA]/50 hover:shadow-[0_8px_28px_rgba(37,99,235,0.18)]',
  pink: 'hover:border-[#F472B6]/50 hover:shadow-[0_8px_28px_rgba(236,72,153,0.18)]',
  indigo: 'hover:border-[#818CF8]/50 hover:shadow-[0_8px_28px_rgba(99,102,241,0.18)]',
  violet: 'hover:border-[#A78BFA]/50 hover:shadow-[0_8px_28px_rgba(139,92,246,0.18)]',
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
  } ${featured ? 'p-6 min-h-[176px] w-full' : 'p-4 min-h-[138px]'}`;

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
        className={baseClass}
        aria-label={`${item.name} — ${item.role} (opens in new tab)`}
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
          OUR SPONSORS &amp; PARTNERS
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
          {/* Tier 1: Featured Platform Partner */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span>Platform Partner</span>
            </div>
            <SponsorCard item={PLATFORM_PARTNER} featured />
          </div>

          {/* Tier 2: Main Ecosystem & Track Sponsors */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Award className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
              <span>Ecosystem &amp; Track Sponsors</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ECOSYSTEM_SPONSORS.map((item) => (
                <SponsorCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Tier 3: Community Partners (Compact supporting slot) */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Handshake className="w-3.5 h-3.5 text-[#93C5FD]" aria-hidden="true" />
              <span>Community Partners</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[1, 2].map((slot) => (
                <div
                  key={slot}
                  className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#1E2A44] bg-[#070B14]/70 p-3 min-h-[82px] text-center"
                >
                  <Layers className="w-4 h-4 text-[#9AA8C2]/50 mb-1" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9AA8C2]/70">
                    TBA
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[11px] text-[#9AA8C2]/80 text-center lg:text-left">
              Community partners announcing soon.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
