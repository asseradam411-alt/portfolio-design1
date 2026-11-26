/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AchievementsPage } from './components/AchievementsPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeDivider } from './components/MarqueeDivider';
import { OverviewDossier } from './components/OverviewDossier';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import {
  downloadPortfolioCv,
  getNextPhotoIndex,
  loadPortfolioData,
  loadTheme,
  parsePageFromHash,
  saveTheme,
  toggleTheme,
  type PortfolioData,
  type PortfolioPage,
  type ProjectCategory,
  type ProjectItem,
  type ThemeMode,
} from './utils/portfolioLogic';

export default function App() {
  const [portfolioData] = useState<PortfolioData>(() => loadPortfolioData());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [activePage, setActivePage] = useState<PortfolioPage>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash) : 'overview'
  );
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => toggleTheme(prev));
  }, []);

  useEffect(() => {
    const pageLabels: Record<PortfolioPage, string> = {
      overview: 'Overview',
      projects: 'Projects',
      achievements: 'Achievements',
      gallery: 'Gallery',
    };
    document.title = `${portfolioData.profile.name} — ${pageLabels[activePage]}`;
  }, [portfolioData.profile.name, activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(parsePageFromHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((page: PortfolioPage) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigatePhoto = useCallback(
    (direction: 'prev' | 'next') => {
      setActivePhotoIndex((prev) => {
        if (prev === null) return null;
        return getNextPhotoIndex(prev, direction, portfolioData.photos.length);
      });
    },
    [portfolioData.photos.length]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111113] dark:bg-[#050505] dark:text-[#F4F4F5] transition-colors duration-200">
      <Header
        freelancerName={portfolioData.profile.name}
        email={portfolioData.profile.email}
        activePage={activePage}
        theme={theme}
        onNavigate={handleNavigate}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        {activePage === 'overview' && (
          <>
            <HeroSection
              profile={portfolioData.profile}
              metrics={portfolioData.metrics}
              onNavigate={handleNavigate}
              onDownloadCv={() => downloadPortfolioCv(portfolioData, theme)}
            />
            <MarqueeDivider />
            <OverviewDossier
              profile={portfolioData.profile}
              projectsCount={portfolioData.projects.length}
              achievementsCount={portfolioData.achievements.length}
              photosCount={portfolioData.photos.length}
              onNavigate={handleNavigate}
            />
          </>
        )}

        {activePage === 'projects' && (
          <ProjectsSection
            projects={portfolioData.projects}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onCategoryChange={setActiveCategory}
            onSearchChange={setSearchQuery}
            onSelectProject={setSelectedProject}
          />
        )}

        {activePage === 'achievements' && (
          <AchievementsPage
            profile={portfolioData.profile}
            achievements={portfolioData.achievements}
          />
        )}

        {activePage === 'gallery' && (
          <PhotoGallerySection
            photos={portfolioData.photos}
            onSelectPhoto={setActivePhotoIndex}
          />
        )}
      </main>

      <Footer
        profile={portfolioData.profile}
        onNavigate={handleNavigate}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <PhotoLightbox
        photos={portfolioData.photos}
        activeIndex={activePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
        onNavigate={handleNavigatePhoto}
      />
    </div>
  );
}
