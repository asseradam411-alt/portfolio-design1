export type PortfolioPage = 'overview' | 'projects' | 'achievements' | 'gallery';

export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'All'
  | 'Product Design'
  | 'Brand Identity'
  | 'Hardware & UI'
  | 'Editorial';

export interface SocialLink {
  id: string;
  platform: 'Email' | 'LinkedIn' | 'GitHub' | 'Behance' | 'Instagram';
  label: string;
  handle: string;
  url: string;
}

export interface FreelancerProfile {
  name: string;
  age: number;
  role: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  headline: string;
  bio: string;
  portraitUrl: string;
  experienceYears: number;
  languages: string;
  education: string;
  services: string[];
  tools: string[];
  socialLinks: SocialLink[];
}

export interface KeyMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  summary: string;
  description: string;
  deliverables: string[];
  outcome: string;
  imageUrl: string;
  featured: boolean;
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  issuer: string;
  impact: string;
  discipline: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  location: string;
  year: string;
  exif: string;
  caption: string;
  imageUrl: string;
}

export interface PortfolioData {
  profile: FreelancerProfile;
  metrics: KeyMetric[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  photos: PhotoItem[];
}

export interface ProfileValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'age' | 'role' | 'location' | 'email' | 'bio', string>>;
}

export interface AchievementInput {
  year: string;
  title: string;
  issuer: string;
  impact: string;
  discipline: string;
}

export interface AchievementValidationResult {
  valid: boolean;
  errors: Partial<Record<'year' | 'title' | 'issuer', string>>;
}

export interface ProjectInput {
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  summary: string;
  outcome: string;
  imageUrl: string;
}

export interface ProjectValidationResult {
  valid: boolean;
  errors: Partial<Record<'title' | 'year' | 'client' | 'summary', string>>;
}

export interface ContactInput {
  senderName: string;
  senderEmail: string;
  projectScope: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<'senderName' | 'senderEmail' | 'message', string>>;
}

export const PORTFOLIO_STORAGE_KEY = 'freelancer_portfolio_v1';
export const THEME_STORAGE_KEY = 'portfolio_theme_v1';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Product Design',
  'Brand Identity',
  'Hardware & UI',
  'Editorial',
];

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: 'Tarek Mansour',
    age: 27,
    role: 'Independent Product Designer & Creative Technologist',
    location: 'Cairo & Remote Worldwide',
    availability: 'Open for Q1 2027 Projects',
    email: 'hello@tarekmansour.studio',
    phone: '+20 100 482 9130',
    headline: 'Crafting tactile digital products, brand systems, and editorial photography.',
    bio: 'I partner directly with founders, cultural institutions, and hardware teams to turn complex concepts into clear, enduring products. Over the past six years of independent practice, my work has bridged interface engineering, print monographs, and documentary art direction.',
    portraitUrl: '/src/assets/images/freelancer_portrait_1795626721208.jpg',
    experienceYears: 6,
    languages: 'Arabic (Native), English (Fluent), French (Conversational)',
    education: 'B.Sc. Digital Media & Interaction Design, First-Class Honours',
    services: [
      '01. Product & Interface Architecture',
      '02. Visual Identity & Print Systems',
      '03. Creative Front-End Prototyping',
      '04. Architectural & Studio Photography',
    ],
    tools: ['Figma', 'TypeScript', 'React', 'WebGL', 'Leica M11', 'InDesign'],
    socialLinks: [
      {
        id: 's-email',
        platform: 'Email',
        label: 'Email',
        handle: 'hello@tarekmansour.studio',
        url: 'mailto:hello@tarekmansour.studio',
      },
      {
        id: 's-linkedin',
        platform: 'LinkedIn',
        label: 'LinkedIn',
        handle: 'in/tarekmansour',
        url: 'https://linkedin.com/in/tarekmansour',
      },
      {
        id: 's-behance',
        platform: 'Behance',
        label: 'Behance',
        handle: 'behance.net/tarekmansour',
        url: 'https://behance.net/tarekmansour',
      },
      {
        id: 's-github',
        platform: 'GitHub',
        label: 'GitHub',
        handle: 'github.com/tarekmansour',
        url: 'https://github.com/tarekmansour',
      },
      {
        id: 's-instagram',
        platform: 'Instagram',
        label: 'Instagram',
        handle: '@tarek.studio',
        url: 'https://instagram.com/tarek.studio',
      },
    ],
  },
  metrics: [
    {
      id: 'm1',
      value: '42+',
      label: 'Shipped Projects',
      detail: 'Across fintech, hardware, and culture',
    },
    {
      id: 'm2',
      value: '6 Yrs',
      label: 'Freelance Practice',
      detail: 'Working directly with founding teams',
    },
    {
      id: 'm3',
      value: '98%',
      label: 'On-Time Delivery',
      detail: 'Measured across 42 client sprints',
    },
    {
      id: 'm4',
      value: '11',
      label: 'Design Honours',
      detail: 'Red Dot, TDC & Awwwards recognitions',
    },
  ],
  projects: [
    {
      id: 'p1',
      title: 'Vesper Wealth Analytics',
      category: 'Product Design',
      year: '2026',
      client: 'Vesper Capital Zurich',
      summary: 'High-clarity portfolio intelligence platform built around editorial typography and calm quantitative charts.',
      description:
        'Redesigned the core institutional research portal and mobile companion from the ground up. Replaced dense legacy spreadsheets with a structured multi-horizon analytical workspace that lets analysts compare quarterly yields in seconds.',
      deliverables: ['Design System', 'Web Application UI', 'Interactive Data Visualization', 'Mobile Companion'],
      outcome: '+38% Weekly Analyst Retention over 6 Months',
      imageUrl: '/src/assets/images/project_fintech_app_1795626722012.jpg',
      featured: true,
    },
    {
      id: 'p2',
      title: 'Aeterna Botanicals Identity',
      category: 'Brand Identity',
      year: '2025',
      client: 'Studio Aeterna London',
      summary: 'Tactile packaging architecture, blind-debossed monograph cartons, and copper-foil stationery system.',
      description:
        'Directed the complete visual language and physical packaging suite for Aeterna’s inaugural botanical formulation line. Balanced frosted apothecary glass with heavyweight cotton board and disciplined Swiss typographic grids.',
      deliverables: ['Brand Strategy', 'Packaging System', 'Art Direction', 'Print Production Specs'],
      outcome: 'Launch Collection Sold Out in 9 Days',
      imageUrl: '/src/assets/images/project_botanical_brand_1795626724303.jpg',
      featured: false,
    },
    {
      id: 'p3',
      title: 'Mod-Aud MA-1 Controller',
      category: 'Hardware & UI',
      year: '2025',
      client: 'Mod-Aud Berlin',
      summary: 'Precision anodized aluminum audio interface pairing tactile knurled hardware with low-latency DSP menus.',
      description:
        'Collaborated with Berlin acoustic engineers to define the physical control hierarchy, custom encoder ergonomics, silk-screened legends, and OLED status states for a studio mastering desk controller.',
      deliverables: ['Industrial UI Layout', 'Control Legend Typography', 'Hardware Prototyping', 'Product Photography'],
      outcome: 'Red Dot Design Concept Honourable Mention 2025',
      imageUrl: '/src/assets/images/project_audio_hardware_1795626722960.jpg',
      featured: false,
    },
    {
      id: 'p4',
      title: 'Grid: Spatial Axis Monograph',
      category: 'Editorial',
      year: '2024',
      client: 'ADC Architectural Press',
      summary: 'A 280-page hardcover architectural compendium exploring daylight geometry in brutalist concrete spaces.',
      description:
        'Designed the grid architecture, chapter sequencing, and duotone plate treatment for an international monograph examining light and shadow across twelve contemporary museums.',
      deliverables: ['Book Architecture', 'Editorial Typography', 'Prepress Duotone Plates', 'Exhibition Posters'],
      outcome: '3,500 First-Edition Hardcovers Distributed Worldwide',
      imageUrl: '/src/assets/images/project_editorial_monograph_1795626723063.jpg',
      featured: false,
    },
  ],
  achievements: [
    {
      id: 'a1',
      year: '2026',
      title: 'Awwwards Site of the Day',
      issuer: 'Awwwards Jury',
      impact: 'Recognized for Vesper Wealth Analytics editorial UI architecture',
      discipline: 'Product Design',
    },
    {
      id: 'a2',
      year: '2025',
      title: 'Red Dot Honourable Mention',
      issuer: 'Red Dot Design Award',
      impact: 'Awarded for physical-digital ergonomics on Mod-Aud MA-1',
      discipline: 'Hardware & UI',
    },
    {
      id: 'a3',
      year: '2025',
      title: 'Certificate of Typographic Excellence',
      issuer: 'Type Directors Club (TDC 71)',
      impact: 'Selected among 180 international book design entries',
      discipline: 'Editorial',
    },
    {
      id: 'a4',
      year: '2024',
      title: 'Keynote Speaker: Tactile Digital Craft',
      issuer: 'Mediterranean Design Summit, Athens',
      impact: 'Delivered opening talk to 600+ independent designers and engineers',
      discipline: 'Leadership',
    },
    {
      id: 'a5',
      year: '2023',
      title: '1st Place, Independent Creators Showcase',
      issuer: 'Cairo Design Week',
      impact: 'Best multi-disciplinary portfolio under age 25',
      discipline: 'Brand Identity',
    },
    {
      id: 'a6',
      year: '2022',
      title: 'First-Class Honours & Dean’s Medal',
      issuer: 'Faculty of Applied Arts & Digital Media',
      impact: 'Top graduating thesis on spatial typography systems',
      discipline: 'Education',
    },
  ],
  photos: [
    {
      id: 'ph1',
      title: 'Silva Pavilion Morning Study',
      location: 'Lisbon, Portugal',
      year: '2026',
      exif: 'Leica M11 · 28mm f/2.8 · 1/500s · ISO 64',
      caption: 'Natural morning shadows stretching across travertine and poured concrete at Silva Art Pavilion.',
      imageUrl: '/src/assets/images/gallery_architecture_photo_1795626724219.jpg',
    },
    {
      id: 'ph2',
      title: 'Studio Daylight Self-Portrait',
      location: 'Zamalek Studio, Cairo',
      year: '2026',
      exif: 'Leica M11 · 50mm f/2.0 · 1/125s · ISO 200',
      caption: 'Afternoon studio portrait captured between client hardware reviews.',
      imageUrl: '/src/assets/images/freelancer_portrait_1795626721208.jpg',
    },
    {
      id: 'ph3',
      title: 'Limestone & Interface Geometry',
      location: 'Zurich, Switzerland',
      year: '2026',
      exif: 'Hasselblad X2D · 55mm f/4.0 · 1/250s · ISO 100',
      caption: 'On-location hardware staging for the Vesper Wealth launch campaign.',
      imageUrl: '/src/assets/images/project_fintech_app_1795626722012.jpg',
    },
    {
      id: 'ph4',
      title: 'Anodized Rotary Precision',
      location: 'Kreuzberg, Berlin',
      year: '2025',
      exif: 'Phase One IQ4 · 80mm f/5.6 · 1/160s · ISO 50',
      caption: 'Macro surface study of the cobalt CNC encoder on the MA-1 pre-production unit.',
      imageUrl: '/src/assets/images/project_audio_hardware_1795626722960.jpg',
    },
    {
      id: 'ph5',
      title: 'Botanical Tactile Proofing',
      location: 'Shoreditch, London',
      year: '2025',
      exif: 'Leica SL3 · 50mm f/4.0 · 1/320s · ISO 100',
      caption: 'Paper stock, copper foil, and frosted bottle material board photographed in north daylight.',
      imageUrl: '/src/assets/images/project_botanical_brand_1795626724303.jpg',
    },
    {
      id: 'ph6',
      title: 'The Concrete Void — Plate 114',
      location: 'Basel, Switzerland',
      year: '2024',
      exif: 'Leica M11 · 35mm f/2.0 · 1/200s · ISO 100',
      caption: 'First press proof of the Grid hardcover monograph photographed on raw brushed steel.',
      imageUrl: '/src/assets/images/project_editorial_monograph_1795626723063.jpg',
    },
  ],
};

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchQuery = ''
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.client.toLowerCase().includes(normalizedQuery) ||
      project.summary.toLowerCase().includes(normalizedQuery) ||
      project.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateProfileInput(input: {
  name: string;
  age: number | string;
  role: string;
  location: string;
  email: string;
  bio: string;
}): ProfileValidationResult {
  const errors: ProfileValidationResult['errors'] = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter a full name (at least 2 characters).';
  }

  const parsedAge = typeof input.age === 'number' ? input.age : Number(input.age);
  if (!Number.isInteger(parsedAge) || parsedAge < 16 || parsedAge > 99) {
    errors.age = 'Age must be a whole number between 16 and 99.';
  }

  if (!input.role.trim()) {
    errors.role = 'Please specify your freelance discipline or role.';
  }

  if (!input.location.trim()) {
    errors.location = 'Please provide a city or remote availability.';
  }

  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid contact email address.';
  }

  if (!input.bio.trim() || input.bio.trim().length < 20) {
    errors.bio = 'Bio should be at least 20 characters to introduce your work clearly.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateAchievementInput(input: AchievementInput): AchievementValidationResult {
  const errors: AchievementValidationResult['errors'] = {};

  if (!/^\d{4}$/.test(input.year.trim())) {
    errors.year = 'Enter a 4-digit year (e.g., 2026).';
  }
  if (!input.title.trim() || input.title.trim().length < 3) {
    errors.title = 'Enter an achievement title (at least 3 characters).';
  }
  if (!input.issuer.trim()) {
    errors.issuer = 'Enter the issuing organization or event.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateProjectInput(input: ProjectInput): ProjectValidationResult {
  const errors: ProjectValidationResult['errors'] = {};

  if (!input.title.trim() || input.title.trim().length < 3) {
    errors.title = 'Project title must be at least 3 characters.';
  }
  if (!/^\d{4}$/.test(input.year.trim())) {
    errors.year = 'Enter a 4-digit year.';
  }
  if (!input.client.trim()) {
    errors.client = 'Enter the client or studio name.';
  }
  if (!input.summary.trim() || input.summary.trim().length < 12) {
    errors.summary = 'Provide a short project summary (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(input: ContactInput): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (!input.senderName.trim() || input.senderName.trim().length < 2) {
    errors.senderName = 'Please enter your name.';
  }
  if (!EMAIL_REGEX.test(input.senderEmail.trim())) {
    errors.senderEmail = 'Please enter a valid email address.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please include a brief project note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getNextPhotoIndex(
  currentIndex: number,
  direction: 'next' | 'prev',
  totalPhotos: number
): number {
  if (totalPhotos <= 0) return -1;
  if (direction === 'next') {
    return (currentIndex + 1) % totalPhotos;
  }
  return (currentIndex - 1 + totalPhotos) % totalPhotos;
}

export function loadPortfolioData(storage?: Pick<Storage, 'getItem'>): PortfolioData {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return DEFAULT_PORTFOLIO;
    const raw = store.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    if (!parsed.profile || !Array.isArray(parsed.projects) || !Array.isArray(parsed.achievements)) {
      return DEFAULT_PORTFOLIO;
    }
    return {
      profile: {
        ...DEFAULT_PORTFOLIO.profile,
        ...parsed.profile,
        socialLinks:
          Array.isArray(parsed.profile.socialLinks) && parsed.profile.socialLinks.length > 0
            ? parsed.profile.socialLinks
            : DEFAULT_PORTFOLIO.profile.socialLinks,
      },
      metrics: Array.isArray(parsed.metrics) && parsed.metrics.length > 0 ? parsed.metrics : DEFAULT_PORTFOLIO.metrics,
      projects: parsed.projects,
      achievements: parsed.achievements,
      photos: Array.isArray(parsed.photos) && parsed.photos.length > 0 ? parsed.photos : DEFAULT_PORTFOLIO.photos,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function savePortfolioData(
  data: PortfolioData,
  storage?: Pick<Storage, 'setItem'>
): boolean {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return false;
    store.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function parsePageFromHash(hash: string): PortfolioPage {
  const normalized = hash.replace(/^#/, '').trim().toLowerCase();
  if (
    normalized === 'overview' ||
    normalized === 'projects' ||
    normalized === 'achievements' ||
    normalized === 'gallery'
  ) {
    return normalized;
  }
  return 'overview';
}

export function clearPortfolioData(storage?: Pick<Storage, 'removeItem'>): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    store?.removeItem(PORTFOLIO_STORAGE_KEY);
  } catch {
    // Ignore storage errors in restricted sandboxes
  }
}

export function loadTheme(storage?: Pick<Storage, 'getItem'>): ThemeMode {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return 'dark';
    const raw = store.getItem(THEME_STORAGE_KEY);
    return raw === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: ThemeMode, storage?: Pick<Storage, 'setItem'>): boolean {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return false;
    store.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function toggleTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function slugifyFilename(value: string): string {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'portfolio-item';
}

export function buildPortfolioCvHtml(
  data: PortfolioData,
  theme: ThemeMode = 'dark',
  imageMap: Record<string, string> = {}
): string {
  const { profile, metrics, projects, achievements } = data;
  const isDark = theme === 'dark';

  const palette = isDark
    ? {
        bg: '#050505',
        surface: '#0E0E11',
        surfaceAlt: '#09090B',
        border: '#27272A',
        text: '#F4F4F5',
        heading: '#FFFFFF',
        muted: '#A1A1AA',
        body: '#D4D4D8',
        accent: '#60A5FA',
        primary: '#2563EB',
        imgBg: '#18181B',
      }
    : {
        bg: '#FAFAFA',
        surface: '#FFFFFF',
        surfaceAlt: '#F4F4F5',
        border: '#E4E4E7',
        text: '#111113',
        heading: '#09090B',
        muted: '#52525B',
        body: '#3F3F46',
        accent: '#1D4ED8',
        primary: '#2563EB',
        imgBg: '#F4F4F5',
      };

  const resolveImg = (url: string) => escapeHtml(imageMap[url] ?? url);

  const socialItems = profile.socialLinks
    .map(
      (link) =>
        `<a class="social-link" href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`
    )
    .join('');

  const metricItems = metrics
    .map(
      (m) => `
      <div class="kpi-cell">
        <div class="kpi-value">${escapeHtml(m.value)}</div>
        <div class="kpi-label">${escapeHtml(m.label)}</div>
        <div class="kpi-detail">${escapeHtml(m.detail)}</div>
      </div>`
    )
    .join('');

  const serviceItems = profile.services
    .map((service) => `<li>${escapeHtml(service)}</li>`)
    .join('');

  const projectItems = projects
    .map(
      (p, idx) => `
      <article class="project-card${idx === 0 ? ' project-lead' : ''}">
        <div class="project-media">
          <img src="${resolveImg(p.imageUrl)}" alt="${escapeHtml(p.title)}" />
        </div>
        <div class="project-body">
          <div>
            <div class="meta-row">
              <span>${escapeHtml(p.category)}</span>
              <span>·</span>
              <span class="mono">${escapeHtml(p.year)}</span>
              <span>·</span>
              <span>${escapeHtml(p.client)}</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="project-desc">${escapeHtml(p.description)}</p>
            <p class="project-deliv">${escapeHtml(p.deliverables.join(' · '))}</p>
          </div>
          <div class="project-foot">
            <span class="outcome">${escapeHtml(p.outcome)}</span>
          </div>
        </div>
      </article>`
    )
    .join('');

  const achievementItems = achievements
    .map(
      (a) => `
      <li class="ach-row">
        <div class="ach-year mono">${escapeHtml(a.year)}</div>
        <div class="ach-main">
          <h3>${escapeHtml(a.title)}</h3>
          <p class="ach-issuer">${escapeHtml(a.issuer)}</p>
          ${a.impact ? `<p class="ach-impact">${escapeHtml(a.impact)}</p>` : ''}
        </div>
        <div class="ach-disc">${escapeHtml(a.discipline)}</div>
      </li>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(profile.name)} — Portfolio &amp; CV</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
      background: ${palette.bg};
      color: ${palette.text};
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      ${isDark ? 'letter-spacing: 0.01em;' : ''}
    }
    a { color: inherit; text-decoration: none; }
    .mono { font-family: "JetBrains Mono", ui-monospace, monospace; font-variant-numeric: tabular-nums; }
    .display { font-family: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif; letter-spacing: -0.025em; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 32px; }
    .topbar {
      border-bottom: 1px solid ${palette.border};
      padding: 18px 0;
      background: ${palette.bg};
    }
    .topbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .brand { font-size: 18px; font-weight: 600; color: ${palette.heading}; }
    .topbar-meta { font-size: 13px; color: ${palette.muted}; }
    .hero { padding: 48px 0 40px; }
    .hero-grid { display: grid; grid-template-columns: 7fr 5fr; gap: 40px; align-items: stretch; }
    .hero-left { display: flex; flex-direction: column; justify-content: space-between; padding: 8px 0; }
    .kicker { font-size: 13px; color: ${palette.muted}; margin: 0; }
    .kicker strong { color: ${palette.heading}; font-weight: 500; }
    h1 {
      margin: 18px 0 0;
      font-family: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;
      font-size: clamp(2rem, 3.6vw, 3.15rem);
      line-height: 1.08;
      letter-spacing: -0.025em;
      font-weight: 600;
      color: ${palette.heading};
    }
    .bio { margin: 20px 0 0; font-size: 15px; line-height: 1.68; color: ${palette.body}; max-width: 62ch; }
    .hero-meta-bar {
      margin-top: 28px;
      padding-top: 20px;
      border-top: 1px solid ${palette.border};
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .contact-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 13px; }
    .contact-primary { color: ${palette.accent}; font-weight: 600; }
    .availability { color: ${palette.muted}; font-size: 12px; }
    .social-row {
      padding-top: 14px;
      border-top: 1px solid ${palette.border};
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 12px;
    }
    .social-links { display: flex; flex-wrap: wrap; gap: 18px; color: ${palette.body}; font-weight: 500; }
    .social-link:hover { color: ${palette.accent}; }
    .portrait-card {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid ${palette.border};
      background: ${palette.imgBg};
      min-height: 400px;
    }
    .portrait-card img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
    .portrait-cap {
      position: absolute;
      inset: auto 0 0 0;
      padding: 20px;
      background: linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.45) 60%, transparent);
      color: #ffffff;
    }
    .portrait-cap-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .portrait-name { font-family: "Bricolage Grotesque", sans-serif; font-size: 18px; font-weight: 600; }
    .portrait-age { font-size: 12px; color: #e4e4e7; }
    .portrait-loc { margin: 4px 0 0; font-size: 12px; color: #d4d4d8; }
    .kpi-strip {
      margin-top: 40px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      background: ${palette.surface};
      border: 1px solid ${palette.border};
      border-radius: 16px;
      overflow: hidden;
    }
    .kpi-cell { padding: 22px 24px; border-right: 1px solid ${palette.border}; }
    .kpi-cell:last-child { border-right: none; }
    .kpi-value { font-family: "Bricolage Grotesque", sans-serif; font-size: 28px; font-weight: 600; color: ${palette.heading}; font-variant-numeric: tabular-nums; }
    .kpi-label { margin-top: 4px; font-size: 14px; font-weight: 600; color: ${palette.text}; }
    .kpi-detail { margin-top: 2px; font-size: 12px; color: ${palette.muted}; }
    .section-band { padding: 48px 0; border-top: 1px solid ${palette.border}; background: ${palette.surfaceAlt}; }
    .section-plain { padding: 48px 0; border-top: 1px solid ${palette.border}; }
    .section-head { padding-bottom: 20px; border-bottom: 1px solid ${palette.border}; margin-bottom: 24px; }
    .section-kicker { margin: 0; font-size: 12px; font-weight: 500; color: ${palette.accent}; }
    .section-title {
      margin: 8px 0 0;
      font-family: "Bricolage Grotesque", sans-serif;
      font-size: 28px;
      font-weight: 600;
      letter-spacing: -0.02em;
      color: ${palette.heading};
    }
    .dossier-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
    .dl-list { margin: 0; padding: 0; }
    .dl-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid ${palette.border};
      font-size: 14px;
    }
    .dl-row dt { color: ${palette.muted}; }
    .dl-row dd { margin: 0; font-weight: 500; color: ${palette.heading}; text-align: right; max-width: 34ch; }
    .sub-label { margin: 0 0 10px; font-size: 12px; color: ${palette.muted}; }
    .service-list { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; font-size: 14px; font-weight: 500; color: ${palette.text}; }
    .toolkit-box { margin-top: 24px; padding-top: 20px; border-top: 1px solid ${palette.border}; font-size: 14px; color: ${palette.body}; }
    .projects-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .project-card {
      background: ${palette.surface};
      border: 1px solid ${palette.border};
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      break-inside: avoid;
    }
    .project-lead { grid-column: span 2; display: grid; grid-template-columns: 7fr 5fr; }
    .project-media { background: ${palette.imgBg}; aspect-ratio: 4 / 3; overflow: hidden; }
    .project-lead .project-media { aspect-ratio: auto; min-height: 280px; }
    .project-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .project-body { padding: 24px; display: flex; flex-direction: column; justify-content: space-between; flex: 1; }
    .meta-row { display: flex; flex-wrap: wrap; gap: 8px; font-size: 12px; color: ${palette.muted}; font-weight: 500; }
    .project-body h3 { margin: 10px 0 0; font-family: "Bricolage Grotesque", sans-serif; font-size: 22px; font-weight: 600; color: ${palette.heading}; }
    .project-desc { margin: 10px 0 0; font-size: 14px; color: ${palette.body}; }
    .project-deliv { margin: 10px 0 0; font-size: 12px; color: ${palette.muted}; }
    .project-foot { margin-top: 18px; padding-top: 14px; border-top: 1px solid ${palette.border}; }
    .outcome { font-size: 12px; font-weight: 600; color: ${palette.accent}; }
    .ach-list { margin: 0; padding: 0; list-style: none; border-top: 1px solid ${palette.border}; }
    .ach-row {
      display: grid;
      grid-template-columns: 2fr 7fr 3fr;
      gap: 24px;
      padding: 20px 0;
      border-bottom: 1px solid ${palette.border};
      align-items: baseline;
      break-inside: avoid;
    }
    .ach-year { font-size: 14px; font-weight: 500; color: ${palette.accent}; }
    .ach-main h3 { margin: 0; font-family: "Bricolage Grotesque", sans-serif; font-size: 18px; font-weight: 600; color: ${palette.heading}; }
    .ach-issuer { margin: 4px 0 0; font-size: 14px; font-weight: 500; color: ${palette.body}; }
    .ach-impact { margin: 6px 0 0; font-size: 13px; color: ${palette.muted}; }
    .ach-disc { text-align: right; font-size: 12px; color: ${palette.muted}; font-weight: 500; }
    .footer { padding: 32px 0; border-top: 1px solid ${palette.border}; background: ${palette.surfaceAlt}; font-size: 12px; color: ${palette.muted}; }
    .footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; }
    @media (max-width: 820px) {
      .hero-grid, .dossier-grid, .projects-grid, .project-lead, .kpi-strip, .ach-row { grid-template-columns: 1fr; }
      .project-lead { grid-column: span 1; }
      .kpi-cell { border-right: none; border-bottom: 1px solid ${palette.border}; }
      .kpi-cell:last-child { border-bottom: none; }
      .ach-disc { text-align: left; }
    }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .container { max-width: 100%; padding: 0 20px; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="container topbar-inner">
      <div class="brand display">${escapeHtml(profile.name)}</div>
      <div class="topbar-meta">${escapeHtml(profile.email)} · ${escapeHtml(profile.phone)}</div>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-left">
            <div>
              <p class="kicker">
                ${escapeHtml(profile.role)} · <strong class="mono">Age ${profile.age}</strong> · ${escapeHtml(profile.location)}
              </p>
              <h1>${escapeHtml(profile.headline)}</h1>
              <p class="bio">${escapeHtml(profile.bio)}</p>
            </div>

            <div class="hero-meta-bar">
              <div class="contact-row">
                <a class="contact-primary" href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>
                <span class="availability">${escapeHtml(profile.availability)}</span>
              </div>
              <div class="social-row">
                <div class="social-links">${socialItems}</div>
                <span class="mono">${escapeHtml(profile.phone)}</span>
              </div>
            </div>
          </div>

          <figure class="portrait-card" style="margin:0;">
            <img src="${resolveImg(profile.portraitUrl)}" alt="${escapeHtml(profile.name)}" />
            <figcaption class="portrait-cap">
              <div class="portrait-cap-top">
                <span class="portrait-name">${escapeHtml(profile.name)}</span>
                <span class="portrait-age mono">Age ${profile.age} · ${profile.experienceYears} Yrs Exp</span>
              </div>
              <p class="portrait-loc">${escapeHtml(profile.location)}</p>
            </figcaption>
          </figure>
        </div>

        <div class="kpi-strip">${metricItems}</div>
      </div>
    </section>

    <section class="section-band">
      <div class="container dossier-grid">
        <div>
          <div class="section-head">
            <p class="section-kicker mono">Freelancer Dossier</p>
            <h2 class="section-title">Profile &amp; Information</h2>
          </div>
          <dl class="dl-list">
            <div class="dl-row"><dt>Full Name</dt><dd>${escapeHtml(profile.name)}</dd></div>
            <div class="dl-row"><dt>Age</dt><dd class="mono">${profile.age} years</dd></div>
            <div class="dl-row"><dt>Discipline</dt><dd>${escapeHtml(profile.role)}</dd></div>
            <div class="dl-row"><dt>Location</dt><dd>${escapeHtml(profile.location)}</dd></div>
            <div class="dl-row"><dt>Education</dt><dd>${escapeHtml(profile.education)}</dd></div>
            <div class="dl-row"><dt>Languages</dt><dd>${escapeHtml(profile.languages)}</dd></div>
            <div class="dl-row"><dt>Direct Email</dt><dd style="color:${palette.accent}">${escapeHtml(profile.email)}</dd></div>
            <div class="dl-row"><dt>Phone</dt><dd class="mono">${escapeHtml(profile.phone)}</dd></div>
          </dl>
        </div>

        <div>
          <div class="section-head">
            <p class="section-kicker mono">Practice &amp; Craft</p>
            <h2 class="section-title">Services &amp; Toolkit</h2>
          </div>
          <h3 class="sub-label mono">Core Services</h3>
          <ul class="service-list">${serviceItems}</ul>
          <div class="toolkit-box">
            <h3 class="sub-label mono">Primary Toolkit</h3>
            <p style="margin:0;">${escapeHtml(profile.tools.join(' · '))}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-plain">
      <div class="container">
        <div class="section-head">
          <p class="section-kicker mono">Portfolio Archive</p>
          <h2 class="section-title">Selected Projects</h2>
        </div>
        <div class="projects-grid">${projectItems}</div>
      </div>
    </section>

    <section class="section-band">
      <div class="container">
        <div class="section-head">
          <p class="section-kicker mono">Honours &amp; Milestones</p>
          <h2 class="section-title">Career Achievements</h2>
        </div>
        <ol class="ach-list">${achievementItems}</ol>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <span>© 2026 ${escapeHtml(profile.name)} · Age ${profile.age} · ${escapeHtml(profile.location)}</span>
      <span class="mono">${escapeHtml(profile.email)} · ${escapeHtml(profile.phone)}</span>
    </div>
  </footer>
</body>
</html>`;
}

async function fetchImageAsDataUrl(url: string): Promise<string | null> {
  if (!url || typeof fetch === 'undefined' || typeof FileReader === 'undefined') {
    return null;
  }
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function downloadPortfolioCv(
  data: PortfolioData,
  theme: ThemeMode = 'dark'
): Promise<boolean> {
  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    return false;
  }

  const uniqueUrls = Array.from(
    new Set([data.profile.portraitUrl, ...data.projects.map((p) => p.imageUrl)].filter(Boolean))
  );
  const imageMap: Record<string, string> = {};
  await Promise.all(
    uniqueUrls.map(async (url) => {
      const dataUrl = await fetchImageAsDataUrl(url);
      if (dataUrl) {
        imageMap[url] = dataUrl;
      }
    })
  );

  const html = buildPortfolioCvHtml(data, theme, imageMap);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${slugifyFilename(data.profile.name)}-cv.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}
