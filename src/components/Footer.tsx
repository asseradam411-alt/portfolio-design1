import { ArrowUpRight } from 'lucide-react';
import type { FreelancerProfile, PortfolioPage } from '../utils/portfolioLogic';

interface FooterProps {
  profile: FreelancerProfile;
  onNavigate: (page: PortfolioPage) => void;
}

export function Footer({ profile, onNavigate }: FooterProps) {
  return (
    <footer className="bg-zinc-100 dark:bg-[#09090B] border-t border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 py-10 transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 space-y-8">
        {/* Social & Contact Reach-Out Strip */}
        <div className="pb-8 border-b border-zinc-200/80 dark:border-zinc-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
              Social &amp; Contact
            </p>
            <p className="mt-1.5 font-display text-lg font-semibold text-zinc-950 dark:text-white">
              Reach out directly for collaborations or project inquiries.
            </p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              <a
                href={`mailto:${profile.email}`}
                className="text-zinc-900 dark:text-zinc-200 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
              >
                {profile.email}
              </a>
              <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">·</span>
              <a
                href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                className="font-mono tabular-nums text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                {profile.phone}
              </a>
            </p>
          </div>

          <div
            aria-label="Footer social links"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium"
          >
            {profile.socialLinks.map((link) => {
              const isExternal = link.url.startsWith('http');
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                >
                  <span>{link.label}</span>
                  {isExternal && (
                    <ArrowUpRight className="w-3 h-3 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Copyright & Page Links */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <p>
            © 2026 {profile.name} · Age {profile.age} · {profile.location}
          </p>

          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'projects', label: 'Projects' },
                { id: 'achievements', label: 'Achievements' },
                { id: 'gallery', label: 'Gallery' },
              ] as const
            ).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
