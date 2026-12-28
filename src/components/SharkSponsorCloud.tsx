import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Gift, Mail, Phone, Sparkles, User, X } from 'lucide-react';

interface SponsorItem {
  id: string;
  name: string;
  role: string;
  logoSrc: string;
  href?: string;
  darkBadge?: boolean;
  wideLogo?: boolean;
  accent: 'blue' | 'pink' | 'violet' | 'amber';
}

const POWERED_BY_PARTNER: SponsorItem = {
  id: 'unstop',
  name: 'Unstop',
  role: 'Co-Powered By · Platform Partner',
  logoSrc: '/images/sponsors/unstop.svg',
  href: 'https://unstop.com',
  accent: 'blue',
};

const ECOSYSTEM_SPONSORS: SponsorItem[] = [
  {
    id: 'root2rise',
    name: 'Root2Rise',
    role: 'Official Career Partner',
    logoSrc: '/images/sponsors/root2rise.png',
    darkBadge: true,
    wideLogo: true,
    accent: 'blue',
  },
  {
    id: 'prune',
    name: 'Prune',
    role: 'Ecosystem Partner',
    logoSrc: '/images/sponsors/prune.png',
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
    role: 'Associate Sponsor',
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
        className={`mb-3 flex items-center justify-center rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105 ${
          item.darkBadge ? 'bg-[#070B14] border border-[#1E2A44]' : 'bg-white/95'
        } ${
          featured
            ? 'w-16 h-16 p-2.5'
            : item.wideLogo
              ? 'w-28 h-14 px-2.5 py-2'
              : 'w-14 h-14 p-2'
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
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  return (
    <div className="w-full">
      {/* Utility Header Row */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9AA8C2]">
          OUR SPONSORS
        </span>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#60A5FA] hover:text-[#F472B6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] rounded"
        >
          BECOME A SPONSOR <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Elevated Obsidian Tiered Cloud */}
      <div className="rounded-[20px] border border-[#1E2A44] bg-[#0A101E] p-5 sm:p-7 shadow-[0_18px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Tier 1: Co-Powered By */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span>Co-Powered By</span>
            </div>
            <SponsorCard item={POWERED_BY_PARTNER} featured />
          </div>

          {/* Tier 2: Ecosystem, Career & Domain Partners */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Award className="w-3.5 h-3.5 text-[#F472B6]" aria-hidden="true" />
              <span>Ecosystem, Career &amp; Domain Partners</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ECOSYSTEM_SPONSORS.map((item) => (
                <SponsorCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Tier 3: In-Kind & Associate Sponsors */}
          <div className="lg:col-span-3 flex flex-col">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
              <Gift className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
              <span>In-Kind &amp; Associate</span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
              {INKIND_SPONSORS.map((item) => (
                <SponsorCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Become a Sponsor Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sponsor-modal-title"
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-[#1E2A44] bg-[#0E1626] p-6 sm:p-7 text-[#F2F6FF] shadow-[0_24px_64px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA]">
                  PARTNERSHIPS · SHARK HACK 2027
                </span>
                <h3 id="sponsor-modal-title" className="mt-1 text-xl font-semibold tracking-tight">
                  Become a Sponsor
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close sponsor details"
                className="rounded-lg border border-[#1E2A44] bg-[#070B14] p-2 text-[#9AA8C2] hover:text-white hover:border-[#60A5FA]/50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 rounded-xl border border-[#1E2A44] bg-[#070B14]/80 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 border border-[#60A5FA]/30 text-[#60A5FA]">
                  <User className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#F2F6FF]">Ekta Chauhan</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#9AA8C2]">Founder</p>
                </div>
              </div>

              <div className="h-px bg-[#1E2A44]" />

              <a
                href="mailto:ekta.chauhan1386@gmail.com"
                className="flex items-center gap-3 text-sm text-[#93C5FD] hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                <span>ekta.chauhan1386@gmail.com</span>
              </a>

              <a
                href="tel:9999465086"
                className="flex items-center gap-3 text-sm text-[#93C5FD] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#F472B6]" aria-hidden="true" />
                <span>9999465086</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
