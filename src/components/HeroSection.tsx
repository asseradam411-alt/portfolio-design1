import { ArrowUpRight, Download, Mail, Phone } from 'lucide-react';
import type { FreelancerProfile, KeyMetric, PortfolioPage } from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  profile: FreelancerProfile;
  metrics: KeyMetric[];
  onNavigate: (page: PortfolioPage) => void;
  onDownloadCv: () => void;
}

export function HeroSection({
  profile,
  metrics,
  onNavigate,
  onDownloadCv,
}: HeroSectionProps) {
  return (
    <section id="overview" className="pt-10 lg:pt-14 pb-10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Split-screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typographic hierarchy + Social/Contact */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-[13px] font-medium text-zinc-600 dark:text-zinc-400 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2.5 gap-y-1">
                <span>{profile.role}</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="flex items-center gap-2">
                  <span className="font-mono tabular-nums text-zinc-950 dark:text-white">
                    Age {profile.age}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.location}</span>
                </span>
              </p>

              <h1
                className="mt-5 font-display font-semibold tracking-tight text-zinc-950 dark:text-white leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {profile.headline}
              </h1>

              <p className="mt-6 text-[16px] leading-[1.68] text-zinc-700 dark:text-zinc-300 max-w-2xl">
                {profile.bio}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('projects')}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#3B82F6]"
                  >
                    <span>View Selected Work</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium text-zinc-900 dark:text-zinc-100 bg-white dark:bg-[#0E0E11] border border-zinc-300 dark:border-zinc-700 rounded-lg hover:border-zinc-500 dark:hover:border-zinc-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#3B82F6]"
                  >
                    <Mail className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <span>Email Directly</span>
                  </a>

                  <button
                    type="button"
                    onClick={onDownloadCv}
                    className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium text-zinc-900 dark:text-zinc-100 bg-white dark:bg-[#0E0E11] border border-zinc-300 dark:border-zinc-700 rounded-lg hover:border-zinc-500 dark:hover:border-zinc-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#3B82F6]"
                  >
                    <Download className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                    <span>Download CV</span>
                  </button>
                </div>

                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {profile.availability}
                </p>
              </div>

              {/* Social & Contact Channels */}
              <div
                aria-label="Social and direct contact links"
                className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                  {profile.socialLinks.map((link) => {
                    const isExternal = link.url.startsWith('http');
                    return (
                      <a
                        key={link.id}
                        href={link.url}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                      >
                        <span>{link.label}</span>
                        {isExternal && (
                          <ArrowUpRight className="w-3 h-3 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
                        )}
                      </a>
                    );
                  })}
                </div>

                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Matching-height editorial portrait */}
          <div className="lg:col-span-5">
            <figure className="relative h-full min-h-[400px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <ResilientImage
                src={profile.portraitUrl}
                alt={`Editorial portrait of ${profile.name}, age ${profile.age}, ${profile.role}`}
                fallbackTitle={profile.name}
                className="w-full h-full object-cover object-top"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/50 to-transparent text-white">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-lg font-semibold tracking-tight">
                    {profile.name}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-zinc-200 whitespace-nowrap">
                    Age {profile.age} · {profile.experienceYears} Yrs Exp
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-300">
                  {profile.location}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-[#0E0E11] transition-colors duration-200">
          {metrics.map((metric) => (
            <div key={metric.id} className="px-5 py-6 lg:px-7">
              <div className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
