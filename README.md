# AveFold Developer Profile Card

**[Open the live profile card on GitHub Pages](https://manojkumargudge.github.io/avefold-profile-card/)**

A responsive, single-file portfolio for [Manojkumar M Hegde](https://github.com/manojkumargudge), a software engineer working in AI and backend development. Open [index.html](index.html) in a browser to use the complete application. No build step or runtime packages are required.

## Project overview and assignment objectives

The AveFold practical assignment was to present a developer’s identity, role, technical skills and GitHub profile in a compact card that works on small and large screens. Later phases added theme preferences and an expandable project showcase. The final review covered keyboard access, browser compatibility and local page-load performance.

[Local setup](#local-setup-and-usage) · [Run tests](#playwright-installation-and-test-execution) · [Browser results](#cross-browser-testing-results) · [Production audit](#production-lighthouse-results) · [Local audit](#local-lighthouse-results) · [Development log](#codex-development-log)

## Features and requirement coverage

The core requirements below come from the initial implementation brief. The subsequent features were requested in later development phases.

| Core requirement | Implementation |
| --- | --- |
| Single standalone page | [index.html](index.html) embeds HTML, CSS, JavaScript, SVG graphics and the favicon. |
| Name and role | Manojkumar M Hegde — Software Engineer \| AI & Backend Developer |
| Technical skills | Python, FastAPI and React appear as labeled badges with inline icons. |
| GitHub profile | A direct link opens [manojkumargudge](https://github.com/manojkumargudge) in the current tab. |
| Responsive, readable design | A centered card uses fluid spacing, an initials avatar, a teal palette and wrapping content. Automated checks cover five viewport widths. |

**Additional features**

- The theme button switches between light and dark palettes. On first visit, the page follows the system preference. A saved choice takes priority on subsequent loads.
- **View Projects** reveals three descriptions and repository links. **Hide Projects** collapses the section.
- Keyboard focus indicators, accessible control states and reduced-motion styles support alternative navigation and display preferences.

| Project | Focus |
| --- | --- |
| [Real-Time Fraud Detection Platform](https://github.com/manojkumargudge/real-time-fraud-detection-platform) | Real-time machine learning with FastAPI, Kafka, PostgreSQL and Redis |
| [Medical Imaging AI](https://github.com/manojkumargudge/medical-imaging-ai) | Chest X-ray classification with PyTorch, MONAI and DICOM integration |
| [Order & Inventory System](https://github.com/manojkumargudge/order-inventory-system) | Inventory management, authorization and transactional consistency |

## Technology stack and implementation approach

| Technology | Purpose |
| --- | --- |
| Semantic HTML and inline SVG | Native controls, headings, a skills list, project articles and scalable graphics |
| CSS custom properties, Grid and Flexbox | Shared theme colors, responsive sizing and animated disclosure |
| Vanilla JavaScript | Theme initialization, storage fallback, project visibility, focus recovery and decorative wave generation |
| Playwright Test 1.66.1 | Development-only regression tests for Chromium, Firefox and WebKit |
| Lighthouse 13.9.1 | Separate local audits of desktop and simulated mobile page loads |

A short script in the document head selects the theme before styles load. The script at the end of the document connects the controls after their elements exist. The page does not fetch remote fonts, scripts or project data. The technologies listed in the portfolio describe the developer’s work and are not dependencies of this page.

## Project directory structure

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Complete application |
| [tests/profile.spec.js](tests/profile.spec.js) | Browser tests and console-error checks |
| [playwright.config.js](playwright.config.js) | Three browser projects, two workers and failure traces |
| [package.json](package.json) | Test scripts and pinned development dependency |
| [package-lock.json](package-lock.json) | Resolved dependency versions for reproducible installs |
| [.gitignore](.gitignore) | Excludes dependencies, generated results and local files |
| [README.md](README.md) | Usage, verification results and development history |

## Local setup and usage

1. Open [index.html](index.html) directly in a modern browser for a quick preview.
2. To check storage and refresh behavior on a stable HTTP origin, run the following command from the directory containing the file with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

3. Visit `http://127.0.0.1:8000/`. Toggle the theme, refresh the page and confirm the selection persists. Use a fresh browser profile to check the first-visit system preference.
4. Use Tab to reach **View Projects**. Press Enter or Space to expand it, then Tab through the repository links. Shift+Tab returns through the controls in reverse order.
5. Stop the optional server with Ctrl+C.

## Playwright installation and test execution

Use Node.js and npm from the project directory. The recorded environment used Node.js 26.13.0 and npm 11.20.0. The initial installation requires network access for packages and browser binaries.

```sh
npm ci
npm run test:install
npm test
```

The suite intercepts a local HTTP URL and serves the actual HTML file through Playwright. No separate server is required. Each test collects console errors and uncaught page exceptions. The link assertions compare the configured destinations without depending on live GitHub availability.

Run a single engine when investigating a failure.

```sh
npm test -- --project=chromium
npm test -- --project=firefox
npm test -- --project=webkit
```

## Cross-browser testing results

The pre-release local run completed in **43.0 seconds**.

| Headless engine | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: |
| Chromium | 13 | 0 | 0 |
| Firefox | 13 | 0 | 0 |
| WebKit | 13 | 0 | 0 |
| **Total** | **39** | **0** | **0** |

Each engine ran the same 13 cases. They cover profile content, skills, link destinations, both first-visit color schemes, theme switching and refresh, blocked storage, repeated disclosure, ARIA states, focus recovery, reduced motion and layouts at **320, 390, 768, 1024 and 1440 CSS pixels**. No browser console errors or uncaught exceptions were recorded in the final suite.

## Production Lighthouse results

For release verification, a temporary copy of the Playwright suite loaded the live URL directly with local request interception removed. All 39 tests passed in 54.2 seconds across Chromium, Firefox and WebKit, with zero failures or skips. Separate HTTP checks of the profile and three project links all returned 200.

Lighthouse 13.9.1 audited the [public HTTPS page](https://manojkumargudge.github.io/avefold-profile-card/) in headless Chromium. The page returned HTTP 200 and matched the committed HTML byte for byte. Each column represents one lab run against GitHub Pages. These measurements do not describe real-user traffic.

| Measurement | Desktop | Simulated mobile |
| --- | ---: | ---: |
| Performance | 100/100 | 100/100 |
| Accessibility | 100/100 | 100/100 |
| Best Practices | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| Largest Contentful Paint | 484 ms | 1,042 ms |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 0 ms | 0 ms |
| HTML resource size | 14,565 B | 14,565 B |
| Total transferred | 5,220 B | 5,217 B |
| Network requests | 1 | 1 |

## Local Lighthouse results

Lighthouse 13.9.1 audited the page in headless Chromium over a loopback HTTP server. Desktop and mobile used separate Lighthouse configurations. These are individual local lab runs, not production measurements or real-user data.

| Category (out of 100) | Desktop before | Desktop final | Mobile before | Mobile final |
| --- | ---: | ---: | ---: | ---: |
| Performance | 100 | 100 | 100 | 100 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best Practices | 96 | 100 | 96 | 100 |
| SEO | 90 | 100 | 90 | 100 |

| Measurement | Desktop before | Desktop final | Mobile before | Mobile final |
| --- | ---: | ---: | ---: | ---: |
| Largest Contentful Paint (LCP) | 192 ms | 233 ms | 710 ms | 846 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 | 0 | 0 |
| Total Blocking Time (TBT) | 0 ms | 0 ms | 2.5 ms | 0 ms |
| HTML resource size | 14,084 B | 14,565 B | 14,084 B | 14,565 B |
| Total transferred | 14,393 B | 14,731 B | 14,393 B | 14,731 B |
| Network requests | 2 | 1 | 2 | 1 |

The final HTML includes a description and favicon. The transfer grew by 338 bytes while eliminating the failed icon request. Both final LCP readings were higher. One run per configuration cannot establish a performance trend. Lighthouse identified no estimated unused CSS or JavaScript savings.

## Accessibility improvements

The audit identified eight issues or compatibility risks. Severity reflects the project review.

| Issue | Severity | Change |
| --- | --- | --- |
| Project titles appeared under Technical skills in heading navigation | Medium | Added a visually hidden Projects H2 above the project H3 headings and used it to name the region. |
| Collapsing content could leave focus on the document body | Medium | Return focus to the disclosure button before making a focused panel inert. |
| The last project link’s outer focus ring could be clipped | Medium | Draw project link focus outlines inside their bounds. |
| Project content was inaccessible without JavaScript | Medium | Show projects by default and reveal working controls during initialization. |
| Rapid Tab navigation could reach a partially revealed link | Medium | Finish expansion immediately when focus enters the panel. |
| Removing list markers could affect list announcements | Low | Explicitly preserve the skills list role. |
| The decorative role separator could be announced | Low | Hide the separator from assistive technology. |
| Browsers without inert support could expose collapsed links | Low | Check for support and leave projects visible when unavailable. |

Edge exposed the expected heading hierarchy and control states in its accessibility tree. Collapsed projects were absent from that tree. The minimum measured text contrast was **6.25:1 in light mode** and **8.03:1 in dark mode**. The smallest measured interactive target dimension was **44 CSS pixels**. The 320px layout also passed the tested overflow checks with text enlarged to 200%.

## Troubleshooting and engineering decisions

| Symptom or finding | Diagnosis and response |
| --- | --- |
| Theme resets after refresh | Storage can be unavailable or origin-specific. Use the same HTTP origin for repeat checks. When storage access throws, the page follows the system on load and still allows temporary theme changes. |
| A collapsed-panel test counted three articles | Inert content remains in the DOM. The test now checks visibility, the inert state and whether hidden links reject focus. |
| WebKit skipped GitHub links | The first complete suite passed 38 of 39 tests. Tab and Alt+Tab skipped native links in the tested WebKit environment. Explicit `tabindex="0"` on the four links restored sequential navigation. Forward and reverse order were checked separately, and the full suite passed on rerun. |
| Lighthouse SEO score was 90 | The document lacked a meta description. A description of the developer and projects brought the local SEO score to 100. |
| A favicon request returned HTTP 404 | The browser requested a missing icon. An inline SVG favicon removed the console error and raised local Best Practices from 96 to 100. |
| Playwright cannot find a browser executable | Run `npm run test:install` after `npm ci` to install the matching browser binaries. |

The page keeps readable inline styles and scripts. Lighthouse estimated about 2 KiB of CSS minification savings. The project retained the readable source and avoided a required build step.

## Codex Development Log

The following entries preserve the application prompts used for Phases 3–10. Each entry records the work and checks performed at that phase.

### Phase 3: Initial profile card implementation

<details>
<summary>Original development prompt</summary>

```text
Create a responsive personal profile card webpage in a single index.html file with embedded CSS and JavaScript.



Display:

- Name: Manojkumar M Hegde
- Role: Software Engineer | AI & Backend Developer
- Technical skills: Python, FastAPI, React
- GitHub: [https://github.com/manojkumargudge](https://github.com/manojkumargudge)

Use a clean, professional design with modern typography, consistent spacing and responsive layouts for desktop and mobile.



For now, implement only the basic profile card. Do not add dark mode or additional interactive features yet.



Explain the implementation and how to preview the webpage locally.



Do not update README.md, commit or push changes yet.
```

</details>

**Implementation.** Built the single-file card with an MH avatar, role, skill badges, inline wave pattern and GitHub profile link.

**Verification.** Edge layout checks passed at 320, 390, 768 and 1440px. The decorative script drew all 26 waves at each width.

### Phase 4: Light/dark mode

<details>
<summary>Original development prompt</summary>

```text
Enhance the existing profile card by implementing a functional light/dark mode toggle using vanilla JavaScript and CSS custom properties.

Add a sun/moon toggle button in the top-right corner. Ensure the background, profile card, text, skill badges and buttons adapt correctly to both themes.

Maintain readable contrast, smooth transitions and mobile responsiveness.

Test the toggle functionality and check for browser console errors.

Preserve the existing profile information and layout. Do not add theme persistence yet.

Do not update README.md, commit or push changes.
```

</details>

**Implementation.** Added the sun/moon control, CSS theme variables, pressed state and motion-aware transitions.

**Verification.** Repeated toggles passed in Edge at 320 and 1440px. Refresh restored light mode at this stage. No console errors were reported.

### Phase 5: Theme persistence

<details>
<summary>Original development prompt</summary>

```text
Improve the existing light/dark mode functionality using localStorage.

- Save the selected theme and restore it when the webpage is reopened or refreshed.
- Respect the operating system's preferred color scheme on the first visit.
- Prevent theme flashing during page load.
- Handle unavailable localStorage gracefully.
- Preserve the existing design and responsiveness.

Test theme switching, persistence after refresh, first-visit system preferences and browser console errors. Report the actual test results.



Do not update README.md, commit or push changes.
```

</details>

**Implementation.** Moved initial theme selection ahead of CSS, prioritized valid saved choices and guarded storage reads and writes.

**Verification.** Edge passed both first-visit preferences, refresh in both themes, reopening with a saved dark theme, early theme selection, blocked storage and temporary switching. No console errors were recorded.

### Phase 6: Premium UI/UX improvements

<details>
<summary>Original development prompt</summary>

```text
Improve the existing profile card's visual design to achieve a premium, modern developer portfolio aesthetic.

- Use a refined teal and neutral color palette for both themes.
- Improve typography, spacing, visual hierarchy and alignment.
- Enhance the initials avatar, technical skill badges and GitHub button.
- Add subtle hover effects and entrance animations.
- Ensure the design looks polished on desktop, tablet and mobile.
- Maintain accessible contrast and reduced-motion support.
- Avoid excessive gradients, animations and visual clutter.

Preserve all existing functionality, including theme persistence and system preferences.



Test the updated design at 320px, 390px, 768px, 1024px and 1440px. Check for horizontal overflow, readability and console errors.



Do not add new functional features yet. Do not update README.md, commit or push changes.
```

</details>

**Implementation.** Refined typography, spacing and both palettes. Added inline skill icons, avatar detailing and restrained motion with a reduced-motion alternative.

**Verification.** Both themes passed all five widths without horizontal overflow. The name fit on one line and the badges on one row. Minimum measured text contrast was 6.25:1 light and 8.03:1 dark. Reduced motion passed with zero console errors.

### Phase 7: Interactive project showcase

<details>
<summary>Original development prompt</summary>

```text
Add an interactive project showcase to the existing profile card.



Create a "View Projects" button that expands and collapses a section containing these three projects:

1. Real-Time Fraud Detection Platform
   - Real-time machine learning pipeline using FastAPI, Kafka, PostgreSQL and Redis.
   - [https://github.com/manojkumargudge/real-time-fraud-detection-platform](https://github.com/manojkumargudge/real-time-fraud-detection-platform)
2. Medical Imaging AI
   - Deep learning-based chest X-ray classification using PyTorch, MONAI and DICOM integration.
   - [https://github.com/manojkumargudge/medical-imaging-ai](https://github.com/manojkumargudge/medical-imaging-ai)
3. Order & Inventory System
   - Secure backend system with inventory management, authorization and transactional consistency.
   - [https://github.com/manojkumargudge/order-inventory-system](https://github.com/manojkumargudge/order-inventory-system)

Each project should display its name, short description and a functional GitHub repository link.



Implement smooth expand/collapse behavior, accessible button states and keyboard support. Ensure the section adapts to both themes and all screen sizes.



Preserve all existing functionality. Test repeated expansion and collapse, project links, theme switching while expanded, mobile responsiveness and console errors.



Do not invent project metrics or add external dependencies. Do not update README.md, commit or push changes.
```

</details>

**Implementation.** Added a native disclosure button, synchronized expanded state, animated panel and three project articles with distinct link names.

**Verification.** All three repository URLs returned HTTP 200 during direct checks. Edge passed repeated toggles, Enter, Space, Tab, theme switching while expanded and all five widths. No console errors were reported.

### Phase 8: Code review and accessibility audit

<details>
<summary>Original development prompt</summary>

```text
Perform a thorough code review and accessibility audit of the existing index.html.



Review the following:

- Semantic HTML and heading hierarchy.
- WCAG 2.2 AA color contrast.
- Keyboard navigation and visible focus indicators.
- ARIA labels, aria-expanded and accessible button states.
- Hidden project content and keyboard focus management.
- Screen reader compatibility.
- Responsive layout and touch target sizes.
- JavaScript error handling and code maintainability.
- External link security.
- Reduced-motion support.

Fix any genuine issues discovered without changing the existing visual design or removing functionality.



Perform browser-based verification and report each issue found, its severity, the fix applied and the actual test results. Do not claim compliance without sufficient evidence.



Do not update README.md, commit or push changes.
```

</details>

**Implementation.** Applied the [eight accessibility improvements](#accessibility-improvements) covering semantics, focus management, progressive enhancement and compatibility. Confirmed the four external links use HTTPS in the current tab.

**Verification.** Edge verified the accessible headings and states, 3px focus outlines, focus recovery, inert links, no-script access, reduced motion, contrast and target dimensions. Both themes passed all five widths with no console errors. Screen reader software was not tested.

### Phase 9: Automated Playwright testing

<details>
<summary>Original development prompt</summary>

```text
Create a reproducible automated browser test suite using Playwright for the existing profile card.



Cover:

- Profile information and technical skills.
- Light/dark mode switching.
- Theme persistence after refresh.
- System theme preferences.
- Unavailable localStorage fallback.
- Project showcase expansion and collapse.
- Keyboard navigation and focus recovery.
- ARIA state synchronization.
- Correct GitHub link destinations.
- Responsive layouts at 320px, 390px, 768px, 1024px and 1440px.
- Reduced-motion support.
- Browser console errors.

Run the tests using Chromium, Firefox and WebKit where available.



Keep Playwright as a development-only dependency. The webpage must remain a standalone index.html with no runtime dependencies.



Report actual passed, failed and skipped test counts. Document any browser installation or execution limitations. Fix genuine application defects discovered during testing and rerun affected tests.



Do not update README.md, commit or push changes yet.
```

</details>

**Implementation.** Created the [test suite](tests/profile.spec.js), [browser configuration](playwright.config.js) and locked development dependencies. Corrected the inert-content assertion and restored keyboard access to GitHub links in WebKit.

**Verification.** All three engines installed. The first complete run had 38 passes and one WebKit failure. After the keyboard fix, the rerun finished in 57.0 seconds with **39 passed, 0 failed, 0 skipped**.

### Phase 10: Performance audit and optimization

<details>
<summary>Original development prompt</summary>

```text
Perform a final performance and production-readiness audit of the existing profile card.



Run Lighthouse audits for desktop and mobile using a local HTTP server.



Measure:

- Performance
- Accessibility
- Best Practices
- SEO
- Largest Contentful Paint
- Cumulative Layout Shift
- Total Blocking Time
- Page size and network requests

Check for unnecessary CSS, redundant JavaScript, layout shifts, missing metadata and rendering issues.



Fix genuine issues without compromising the existing visual design, accessibility or functionality. Aim for Lighthouse scores of 95 or higher where practical.



Review the WebKit tabindex fix to ensure it preserves natural keyboard navigation.



Rerun the complete 39-test Playwright suite after any changes.



Report actual Lighthouse scores, improvements made, final test results and any remaining limitations. Do not fabricate measurements.



Do not update README.md, commit or push changes yet.
```

</details>

**Implementation.** Added the missing description and inline favicon. Retained the WebKit keyboard fix after comparing forward and reverse navigation with and without explicit tab stops.

**Verification.** Both [local Lighthouse audits](#local-lighthouse-results) scored 100 in all four categories after the changes. WebKit followed all six controls in document order and reversed that sequence with Shift+Tab. The final regression run completed in 42.7 seconds with **39 passed, 0 failed, 0 skipped**.

## Known limitations

- Headless engines and simulated viewport sizes do not establish physical-device or native Safari behavior.
- Browser accessibility-tree inspection and automated scores cannot establish full WCAG 2.2 AA conformance. Manual testing with screen readers remains outstanding.
- Local Lighthouse runs do not measure public hosting latency, compression, cache settings or real-user performance. Browser launch flags disabled back/forward cache evaluation.
- When browser storage is blocked, the selected theme lasts only for the current page visit. Opening the file directly can also produce browser-specific storage behavior.
- Repository availability can change. The automated suite verifies the URLs, while the HTTP status checks were a point-in-time observation.

## Author

**Manojkumar M Hegde**

Software Engineer | AI & Backend Developer

[GitHub profile](https://github.com/manojkumargudge)
