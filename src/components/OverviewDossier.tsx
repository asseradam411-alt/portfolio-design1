import { ArrowUpRight } from 'lucide-react';
import type { FreelancerProfile, PortfolioPage } from '../utils/portfolioLogic';

interface OverviewDossierProps {
  profile: FreelancerProfile;
  projectsCount: number;
  achievementsCount: number;
  photosCount: number;
  onNavigate: (page: PortfolioPage) => void;
}

export function OverviewDossier({
  profile,
  projectsCount,
  achievementsCount,
  photosCount,
  onNavigate,
}: OverviewDossierProps) {
  return (
    <section className="py-14 bg-zinc-100/70 dark:bg-[#09090B] border-t border-zinc-200 dark:border-zinc-800 transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Column: Freelancer Information Dossier */}
          <div className="lg:col-span-6">
            <div className="pb-6 border-b border-zinc-200 dark:border-zinc-800">
              <p className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
                Freelancer Dossier
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                Profile &amp; Information
              </h2>
            </div>

            <dl className="mt-6 divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-400">Full Name</dt>
                <dd className="font-medium text-zinc-950 dark:text-white text-right">{profile.name}</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-400">Age</dt>
                <dd className="font-mono tabular-nums font-medium text-zinc-950 dark:text-white text-right">
                  {profile.age} years
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-400">Discipline</dt>
                <dd className="font-medium text-zinc-950 dark:text-white text-right">{profile.role}</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-400">Location</dt>
                <dd className="font-medium text-zinc-950 dark:text-white text-right">{profile.location}</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-400">Education</dt>
                <dd className="font-medium text-zinc-950 dark:text-white text-right max-w-[30ch]">
                  {profile.education}
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-400">Languages</dt>
                <dd className="font-medium text-zinc-950 dark:text-white text-right max-w-[30ch]">
                  {profile.languages}
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-400">Direct Email</dt>
                <dd className="text-right">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-zinc-600 dark:text-zinc-400">Phone</dt>
                <dd className="text-right font-mono tabular-nums">
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-zinc-950 dark:text-white hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    {profile.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Services, Toolkit & Dedicated Page Directory */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="pb-6 border-b border-zinc-200 dark:border-zinc-800">
                <p className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
                  Practice &amp; Craft
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Services &amp; Sections
                </h2>
              </div>

              <div>
                <h3 className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                  Core Services
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {profile.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
                  Primary Toolkit
                </h3>
                <p className="mt-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {profile.tools.join(' · ')}
                </p>
              </div>
            </div>

            {/* Dedicated Landing Pages Directory */}
            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="p-4 rounded-xl bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {projectsCount} works
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-base font-semibold text-zinc-950 dark:text-white">
                  Projects
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('achievements')}
                className="p-4 rounded-xl bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {achievementsCount} awards
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-base font-semibold text-zinc-950 dark:text-white">
                  Achievements
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="p-4 rounded-xl bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                    {photosCount} frames
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display text-base font-semibold text-zinc-950 dark:text-white">
                  Gallery
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
