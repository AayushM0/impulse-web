import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Briefcase, Gift, Globe, Handshake, Mail, Phone, Sparkles, User, X } from 'lucide-react';

interface SponsorItem {
  id: string;
  name: string;
  title: string;
  logoSrc: string;
  href?: string;
  darkBadge?: boolean;
  wideLogo?: boolean;
  accent: 'blue' | 'pink' | 'violet' | 'amber';
  icon: typeof Sparkles;
}

const SPONSORS: SponsorItem[] = [
  {
    id: 'unstop',
    name: 'Unstop',
    title: 'Co-Powered By',
    logoSrc: '/images/sponsors/unstop.svg',
    href: 'https://unstop.com',
    accent: 'blue',
    icon: Sparkles,
  },
  {
    id: 'root2rise',
    name: 'Root2Rise',
    title: 'Official Career Partner',
    logoSrc: '/images/sponsors/root2rise.png',
    darkBadge: true,
    wideLogo: true,
    accent: 'blue',
    icon: Briefcase,
  },
  {
    id: 'prune',
    name: 'Prune',
    title: 'Ecosystem Partner',
    logoSrc: '/images/sponsors/prune.png',
    accent: 'pink',
    icon: Award,
  },
  {
    id: 'dot-xyz',
    name: 'domain .xyz',
    title: 'Domain Partner',
    logoSrc: '/images/sponsors/xyz.svg',
    accent: 'violet',
    icon: Globe,
  },
  {
    id: 'codecrafters',
    name: 'CodeCrafters',
    title: 'In-Kind Sponsor',
    logoSrc: '/images/sponsors/codecrafters.svg',
    href: 'https://codecrafters.io',
    accent: 'blue',
    icon: Gift,
  },
  {
    id: 'cobuild',
    name: 'CoBuild',
    title: 'Associate Sponsor',
    logoSrc: '/images/sponsors/cobuild.jpg',
    accent: 'amber',
    icon: Handshake,
  },
];

// Group sponsors only when they share the exact same title
const SPONSOR_GROUPS = SPONSORS.reduce<Array<{ title: string; icon: typeof Sparkles; accent: SponsorItem['accent']; items: SponsorItem[] }>>(
  (groups, item) => {
    const existing = groups.find((g) => g.title === item.title);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.push({ title: item.title, icon: item.icon, accent: item.accent, items: [item] });
    }
    return groups;
  },
  []
);

const ICON_COLOR: Record<SponsorItem['accent'], string> = {
  blue: 'text-[#60A5FA]',
  pink: 'text-[#F472B6]',
  violet: 'text-[#A78BFA]',
  amber: 'text-[#FBBF24]',
};

const ACCENT_RING: Record<SponsorItem['accent'], string> = {
  blue: 'hover:border-[#60A5FA]/50 hover:shadow-[0_8px_28px_rgba(37,99,235,0.18)]',
  pink: 'hover:border-[#F472B6]/50 hover:shadow-[0_8px_28px_rgba(236,72,153,0.18)]',
  violet: 'hover:border-[#A78BFA]/50 hover:shadow-[0_8px_28px_rgba(139,92,246,0.18)]',
  amber: 'hover:border-[#FBBF24]/50 hover:shadow-[0_8px_28px_rgba(251,191,36,0.16)]',
};

function SponsorCard({ item }: { item: SponsorItem }) {
  const baseClass = `group relative flex flex-col items-center justify-center text-center rounded-xl border border-[#1E2A44] bg-[#0E1626] p-5 min-h-[152px] w-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
    ACCENT_RING[item.accent]
  }`;

  const inner = (
    <>
      <div
        className={`mb-3 flex items-center justify-center rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105 ${
          item.darkBadge ? 'bg-[#070B14] border border-[#1E2A44]' : 'bg-white/95'
        } ${item.wideLogo ? 'w-28 h-14 px-2.5 py-2' : 'w-14 h-14 p-2'}`}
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
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.name} — ${item.title} (opens in new tab)`}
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

      {/* Elevated Obsidian Cloud — each distinct title has its own section */}
      <div className="rounded-[20px] border border-[#1E2A44] bg-[#0A101E] p-5 sm:p-7 shadow-[0_18px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          {SPONSOR_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="flex flex-col"
                style={group.items.length > 1 ? { gridColumn: `span ${Math.min(group.items.length, 3)}` } : undefined}
              >
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#F2F6FF]">
                  <Icon className={`w-3.5 h-3.5 ${ICON_COLOR[group.accent]}`} aria-hidden="true" />
                  <span>{group.title}</span>
                </div>
                <div
                  className={`grid gap-3.5 ${
                    group.items.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {group.items.map((item) => (
                    <SponsorCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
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
