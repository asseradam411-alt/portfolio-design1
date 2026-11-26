import type { AchievementItem, FreelancerProfile } from '../utils/portfolioLogic';

interface AchievementsPageProps {
  profile: FreelancerProfile;
  achievements: AchievementItem[];
}

export function AchievementsPage({
  profile,
  achievements,
}: AchievementsPageProps) {
  return (
    <section id="achievements" className="py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Standalone Landing Header */}
        <div className="pb-10 border-b border-zinc-200 dark:border-zinc-800">
          <p className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
            Honours &amp; Milestones · {profile.name}
          </p>
          <h1
            className="mt-3 font-display text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Career Achievements
          </h1>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            International design awards, speaking invitations, and academic recognitions earned across {profile.experienceYears} years of independent practice.
          </p>
        </div>

        {/* Summary Strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-[#0E0E11] transition-colors duration-200">
          <div className="px-6 py-5">
            <div className="font-display text-3xl font-semibold text-zinc-950 dark:text-white tabular-nums">
              {achievements.length}
            </div>
            <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Recorded Honours &amp; Awards</div>
          </div>
          <div className="px-6 py-5">
            <div className="font-display text-3xl font-semibold text-zinc-950 dark:text-white tabular-nums">
              {profile.experienceYears} Yrs
            </div>
            <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Independent Freelance Practice</div>
          </div>
          <div className="px-6 py-5">
            <div className="font-display text-3xl font-semibold text-zinc-950 dark:text-white tabular-nums">
              Age {profile.age}
            </div>
            <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">Based in {profile.location}</div>
          </div>
        </div>

        {/* Full Chronological Ledger */}
        <ol
          data-testid="achievements-list"
          className="mt-10 divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800"
        >
          {achievements.map((item) => (
            <li
              key={item.id}
              className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline"
            >
              <div className="sm:col-span-2 font-mono text-sm tabular-nums font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                {item.year}
              </div>
              <div className="sm:col-span-7">
                <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {item.issuer}
                </p>
                {item.impact && (
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.impact}
                  </p>
                )}
              </div>
              <div className="sm:col-span-3 sm:text-right text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                {item.discipline}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
