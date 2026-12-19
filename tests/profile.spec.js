const { test: base, expect } = require('@playwright/test');
const path = require('node:path');

// Serve the actual file at a stable origin without a server or network access.
const url = 'http://localhost/index.html';
const github = 'https://github.com/manojkumargudge';
const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.route(url, route => route.fulfill({
      path: path.resolve(__dirname, '../index.html'),
      contentType: 'text/html; charset=utf-8',
    }));
    await use(page);
    expect(errors, 'Browser errors').toEqual([]);
  },
});

const theme = page => page.getByRole('button', { name: 'Dark mode' });
const toggle = page => page.getByRole('button', { name: /Projects$/ });

async function checkTheme(page, dark) {
  await expect(theme(page)).toHaveAttribute('aria-pressed', String(dark));
  await expect(page.locator('html')).toHaveCSS('color-scheme', dark ? 'dark' : 'light');
  await expect(page.locator(dark ? '.sun' : '.moon')).toBeVisible();
}

test('profile, skills and GitHub profile destination', async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Manojkumar M Hegde');
  await expect(page.locator('.profile > p')).toHaveText('Software Engineer | AI & Backend Developer');
  await expect(page.getByRole('listitem')).toHaveText(['Python', 'FastAPI', 'React']);
  await expect(page.getByRole('link', { name: 'View GitHub profile' })).toHaveAttribute('href', github);
});

for (const scheme of ['light', 'dark']) {
  test('first visit follows ' + scheme + ' system preference, saved choice wins', async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto(url);
    const dark = scheme === 'dark';
    await checkTheme(page, dark);
    await theme(page).click();
    await checkTheme(page, !dark);
    await page.reload();
    await checkTheme(page, !dark);
    await theme(page).click();
    await checkTheme(page, dark);
  });
}

test('blocked storage falls back to system and permits temporary changes', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Blocked', 'SecurityError'); },
  }));
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto(url);
  await checkTheme(page, true);
  await theme(page).click();
  await checkTheme(page, false);
  await page.reload();
  await checkTheme(page, true);
});

async function checkPanel(page, open) {
  await expect(toggle(page)).toHaveAttribute('aria-controls', 'projects');
  await expect(toggle(page)).toHaveAttribute('aria-expanded', String(open));
  await expect(toggle(page)).toHaveAccessibleName(open ? 'Hide Projects' : 'View Projects');
  await expect(page.locator('#projects')).toHaveJSProperty('inert', !open);
  // Inert descendants remain in the DOM even when excluded from keyboard navigation.
  if (open) await expect(page.getByRole('article')).toHaveCount(3);
  await expect(page.locator('#projects')).toBeVisible({ visible: open });
}

test('repeated disclosure and theme changes preserve project state', async ({ page }) => {
  await page.goto(url);
  await checkPanel(page, false);
  for (let i = 0; i < 2; i++) {
    await toggle(page).click();
    await theme(page).click();
    await checkTheme(page, i === 0);
    await checkPanel(page, true);
    await toggle(page).click();
    await checkPanel(page, false);
  }
});

test('project names, descriptions and repository destinations', async ({ page }) => {
  await page.goto(url);
  await toggle(page).click();
  for (const [name, text, slug] of [
    ['Real-Time Fraud Detection Platform', 'FastAPI, Kafka, PostgreSQL and Redis', 'real-time-fraud-detection-platform'],
    ['Medical Imaging AI', 'PyTorch, MONAI and DICOM', 'medical-imaging-ai'],
    ['Order & Inventory System', 'authorization and transactional consistency', 'order-inventory-system'],
  ]) {
    const article = page.getByRole('article').filter({ hasText: name });
    await expect(article.getByRole('heading')).toHaveText(name);
    await expect(article.locator('p')).toContainText(text);
    await expect(article.getByRole('link', { name: 'View on GitHub: ' + name }))
      .toHaveAttribute('href', github + '/' + slug);
  }
});

test('keyboard order, activation, focus recovery and inert links', async ({ page }) => {
  await page.goto(url);
  const first = page.locator('article a').first();
  for (const control of [theme(page), page.getByRole('link').first(), toggle(page)]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(first).toBeFocused();
  // Collapse without first moving focus to the button.
  await toggle(page).evaluate(button => button.click());
  await expect(toggle(page)).toBeFocused();
  await first.evaluate(link => link.focus());
  await expect(toggle(page)).toBeFocused();
  await page.keyboard.press('Space');
  await checkPanel(page, true);
  await page.keyboard.press('Space');
  await checkPanel(page, false);
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test('responsive layout at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto(url);
    for (const open of [false, true]) {
      if (open) await toggle(page).click();
      await checkPanel(page, open);
      for (const dark of [false, true]) {
        if (dark) await theme(page).click();
        await checkTheme(page, dark);
        await expect.poll(() => page.evaluate(() => {
          const panel = document.querySelector('#projects');
          return document.documentElement.scrollWidth <= innerWidth &&
            (panel.inert || panel.clientHeight >= panel.firstElementChild.scrollHeight - 1) &&
            [...document.querySelectorAll('main,.profile,h1,li,article,p,a,button')].every(el =>
              el.scrollWidth <= el.clientWidth + 1);
        })).toBe(true);
      }
      await theme(page).click();
    }
  });
}

test('reduced motion disables entrance and disclosure animations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url);
  await expect(page.locator('main')).toHaveCSS('animation-name', 'none');
  await toggle(page).click();
  for (const selector of ['#projects', '.projects-toggle svg', '.theme-toggle', 'body']) {
    await expect(page.locator(selector)).toHaveCSS('transition-duration', '0s');
  }
  await checkPanel(page, true);
});
