import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PORTFOLIO,
  buildPortfolioCvHtml,
  filterProjects,
  getNextPhotoIndex,
  loadPortfolioData,
  loadTheme,
  parsePageFromHash,
  savePortfolioData,
  saveTheme,
  slugifyFilename,
  toggleTheme,
  validateAchievementInput,
  validateContactForm,
  validateProfileInput,
  validateProjectInput,
} from './portfolioLogic';

test('parsePageFromHash maps valid hashes and falls back to overview', () => {
  assert.equal(parsePageFromHash('#projects'), 'projects');
  assert.equal(parsePageFromHash('#achievements'), 'achievements');
  assert.equal(parsePageFromHash('#gallery'), 'gallery');
  assert.equal(parsePageFromHash('#overview'), 'overview');
  assert.equal(parsePageFromHash('#contact'), 'overview');
  assert.equal(parsePageFromHash(''), 'overview');
});

test('filterProjects filters by category and search query accurately', () => {
  const all = filterProjects(DEFAULT_PORTFOLIO.projects, 'All');
  assert.equal(all.length, 4);

  const productOnly = filterProjects(DEFAULT_PORTFOLIO.projects, 'Product Design');
  assert.equal(productOnly.length, 1);
  assert.equal(productOnly[0].title, 'Vesper Wealth Analytics');

  const queryMatch = filterProjects(DEFAULT_PORTFOLIO.projects, 'All', 'Berlin');
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].title, 'Mod-Aud MA-1 Controller');

  const noMatch = filterProjects(DEFAULT_PORTFOLIO.projects, 'Editorial', 'Zurich');
  assert.equal(noMatch.length, 0);
});

test('validateProfileInput rejects invalid age, email, or empty fields', () => {
  const invalid = validateProfileInput({
    name: 'A',
    age: 12,
    role: '',
    location: '',
    email: 'not-an-email',
    bio: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.age);
  assert.ok(invalid.errors.role);
  assert.ok(invalid.errors.location);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.bio);

  const valid = validateProfileInput({
    name: 'Nadia Karim',
    age: 25,
    role: 'Freelance Brand Designer',
    location: 'Alexandria',
    email: 'nadia@karim.design',
    bio: 'Independent designer focused on editorial identity and digital craft.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateAchievementInput and validateProjectInput enforce required fields', () => {
  const badAch = validateAchievementInput({
    year: '25',
    title: 'Hi',
    issuer: '',
    impact: '',
    discipline: 'Design',
  });
  assert.equal(badAch.valid, false);
  assert.ok(badAch.errors.year);
  assert.ok(badAch.errors.title);
  assert.ok(badAch.errors.issuer);

  const badProj = validateProjectInput({
    title: 'Ab',
    category: 'Product Design',
    year: '2026',
    client: '',
    summary: 'Short',
    outcome: '',
    imageUrl: '',
  });
  assert.equal(badProj.valid, false);
  assert.ok(badProj.errors.title);
  assert.ok(badProj.errors.client);
  assert.ok(badProj.errors.summary);
});

test('validateContactForm catches invalid email and short messages', () => {
  const bad = validateContactForm({
    senderName: '',
    senderEmail: 'bad',
    projectScope: 'Product Design',
    message: 'Hey',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.senderName);
  assert.ok(bad.errors.senderEmail);
  assert.ok(bad.errors.message);

  const good = validateContactForm({
    senderName: 'Samir Ali',
    senderEmail: 'samir@example.com',
    projectScope: 'Brand Identity',
    message: 'Looking to redesign our studio site for Q2 launch.',
  });
  assert.equal(good.valid, true);
});

test('getNextPhotoIndex wraps cleanly in both directions', () => {
  assert.equal(getNextPhotoIndex(0, 'prev', 6), 5);
  assert.equal(getNextPhotoIndex(5, 'next', 6), 0);
  assert.equal(getNextPhotoIndex(2, 'next', 6), 3);
  assert.equal(getNextPhotoIndex(0, 'next', 0), -1);
});

test('loadPortfolioData and savePortfolioData round-trip safely with mock storage', () => {
  const memory = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, val: string) => {
      memory.set(key, val);
    },
  };

  const initial = loadPortfolioData(mockStorage);
  assert.equal(initial.profile.name, 'Tarek Mansour');
  assert.equal(initial.profile.age, 27);

  const modified = {
    ...initial,
    profile: { ...initial.profile, name: 'Lina Farouk', age: 29 },
  };
  assert.equal(savePortfolioData(modified, mockStorage), true);

  const reloaded = loadPortfolioData(mockStorage);
  assert.equal(reloaded.profile.name, 'Lina Farouk');
  assert.equal(reloaded.profile.age, 29);
  assert.ok(reloaded.profile.socialLinks.length >= 4);

  // Legacy stored profile without socialLinks falls back to defaults
  mockStorage.setItem(
    'freelancer_portfolio_v1',
    JSON.stringify({
      profile: { name: 'Legacy User', age: 24 },
      projects: [],
      achievements: [],
    })
  );
  const migrated = loadPortfolioData(mockStorage);
  assert.equal(migrated.profile.name, 'Legacy User');
  assert.equal(migrated.profile.socialLinks.length, DEFAULT_PORTFOLIO.profile.socialLinks.length);
});

test('loadTheme, saveTheme, and toggleTheme manage theme state cleanly', () => {
  const memory = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => memory.get(key) ?? null,
    setItem: (key: string, val: string) => {
      memory.set(key, val);
    },
  };

  assert.equal(loadTheme(mockStorage), 'dark');
  assert.equal(toggleTheme('dark'), 'light');
  assert.equal(toggleTheme('light'), 'dark');

  assert.equal(saveTheme('light', mockStorage), true);
  assert.equal(loadTheme(mockStorage), 'light');

  assert.equal(saveTheme('dark', mockStorage), true);
  assert.equal(loadTheme(mockStorage), 'dark');
});

test('slugifyFilename and buildPortfolioCvHtml format safe downloadable CV output matching site theme', () => {
  assert.equal(slugifyFilename('Tarek Mansour'), 'tarek-mansour');
  assert.equal(slugifyFilename('Silva Pavilion — Study!'), 'silva-pavilion-study');
  assert.equal(slugifyFilename('***'), 'portfolio-item');

  const darkHtml = buildPortfolioCvHtml(
    {
      ...DEFAULT_PORTFOLIO,
      profile: {
        ...DEFAULT_PORTFOLIO.profile,
        name: 'Tarek <Mansour>',
      },
    },
    'dark',
    { [DEFAULT_PORTFOLIO.profile.portraitUrl]: 'data:image/jpeg;base64,TESTPORTRAIT' }
  );
  assert.ok(darkHtml.includes('Tarek &lt;Mansour&gt;'));
  assert.ok(darkHtml.includes('Bricolage Grotesque'));
  assert.ok(darkHtml.includes('background: #050505'));
  assert.ok(darkHtml.includes('data:image/jpeg;base64,TESTPORTRAIT'));
  assert.ok(darkHtml.includes('Vesper Wealth Analytics'));
  assert.ok(darkHtml.includes('Awwwards Site of the Day'));

  const lightHtml = buildPortfolioCvHtml(DEFAULT_PORTFOLIO, 'light');
  assert.ok(lightHtml.includes('background: #FAFAFA'));
  assert.ok(lightHtml.includes('color: #111113'));
});
