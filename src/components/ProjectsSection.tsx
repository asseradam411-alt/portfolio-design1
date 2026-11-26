import { ArrowUpRight, Search } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  filterProjects,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/portfolioLogic';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  activeCategory: ProjectCategory;
  searchQuery: string;
  onCategoryChange: (category: ProjectCategory) => void;
  onSearchChange: (query: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  projects,
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSelectProject,
}: ProjectsSectionProps) {
  const filtered = filterProjects(projects, activeCategory, searchQuery);

  return (
    <section id="projects" className="py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        {/* Section Heading & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <p className="text-xs font-mono text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
              Portfolio Archive
            </p>
            <h1 className="mt-3 font-display text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              Selected Projects
            </h1>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              Commissioned product systems, tactile hardware interfaces, brand monographs, and editorial publications.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Search input */}
            <div className="relative">
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <Search
                className="w-4 h-4 text-zinc-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search title or client..."
                className="w-full sm:w-52 pl-9 pr-3 py-2 min-h-[40px] text-sm bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6]"
              />
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-[#0E0E11] border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-x-auto"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={`px-3 py-1.5 min-h-[34px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#3B82F6] ${
                      isActive
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Projects Bento Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 py-16 px-6 text-center bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-zinc-800 rounded-2xl">
            <p className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
              No matching projects found
            </p>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              Try switching category tabs or clearing your search filter.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onSearchChange('');
              }}
              className="mt-5 px-4 py-2.5 min-h-[40px] text-xs font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="projects-grid"
            className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filtered.map((project, index) => {
              const isLeadFeature = activeCategory === 'All' && !searchQuery && index === 0;

              return (
                <article
                  key={project.id}
                  className={`group bg-white dark:bg-[#0E0E11] border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden transition-colors hover:border-zinc-400 dark:hover:border-zinc-600 ${
                    isLeadFeature ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                  }`}
                >
                  <div
                    className={`overflow-hidden bg-zinc-100 dark:bg-zinc-900 ${
                      isLeadFeature
                        ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[380px]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={project.imageUrl}
                      alt={`${project.title} — ${project.category} project for ${project.client}`}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div
                    className={`p-6 lg:p-7 flex flex-col justify-between ${
                      isLeadFeature ? 'lg:col-span-5' : 'flex-1'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.client}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {project.description}
                      </p>

                      <p className="mt-3 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {project.deliverables.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] truncate">
                        {project.outcome}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect ${project.title} case study`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800 rounded-lg hover:bg-[#2563EB] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2563EB] dark:focus-visible:outline-[#3B82F6]"
                      >
                        <span>Enlarge</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
