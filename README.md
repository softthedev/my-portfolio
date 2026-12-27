# My Portfolio — a React website, explained from the start

This is my personal portfolio website. It is built with **React** and **Vite**.
This file explains the whole project in simple words: the files, what each file
does, how the code becomes a website, and how to change it.

It is written for a beginner. You do not need to know React to read it.

---

## 1. The short version

When you run `npm run dev` and open `http://localhost:3000`, this happens:

1. The browser loads `index.html`.
2. `index.html` has one empty box: `<div id="root"></div>`.
3. `index.html` loads `src/main.jsx`.
4. `main.jsx` takes the component `App` and puts it inside that empty box.
5. `App.jsx` shows 10 components one after the other: Nav, Hero, Services,
   Work, Process, Pricing, About, Faq, Cta, Footer.
6. Each component gets its text and links from `src/data/portfolio.js`.
7. `src/styles.css` gives everything its colors, sizes, spacing and animation.

That is the whole site. Everything else is detail.

---

## 2. The tools, in plain words

| Tool | What it is |
| --- | --- |
| **Node.js** | A program that runs JavaScript outside the browser. `npm` comes with it. |
| **npm** | The package manager. It downloads code that other people wrote. |
| **`package.json`** | The list of the project. It holds the name, the scripts (`dev`, `build`) and the packages we need. |
| **`node_modules/`** | The folder where npm puts the downloaded packages. It is not on GitHub. It is made again by `npm install`. |
| **`package-lock.json`** | A record of the exact package versions that were installed. |
| **React** | A library that builds a page from small pieces called **components**. |
| **Vite** | The build tool. It turns our files into a website. It starts the dev server. |
| **JSX** | HTML-like code inside JavaScript. React converts it into normal JavaScript. |

---

## 3. The first files, in order

These are the files that start the project:

### `package.json`

```json
{
  "name": "portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 3000",
    "build": "vite build",
    "preview": "vite preview --host 127.0.0.1 --port 3000"
  },
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "vite": "^7.0.0"
  }
}
```

- `scripts` are the shortcut commands. `npm run dev` runs `vite --host 127.0.0.1 --port 3000`.
- `dependencies` are the packages the site needs to work: React and React DOM
  (React DOM puts React on the page).
- `devDependencies` are the packages needed only while we build: Vite and its
  React plugin (the plugin teaches Vite to read `.jsx` files).
- `"type": "module"` lets us use `import` and `export` in every file.

### `vite.config.js`

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 3000 },
  preview: { host: '127.0.0.1', port: 3000 },
});
```

This is the settings file for Vite. It turns on the React plugin and says the
dev server must listen on this computer only (`127.0.0.1`), on port `3000`.

**Why not `0.0.0.0`?** `0.0.0.0` means "other devices on the network can open
the site too". To print the link for those devices, Vite asks Android for the
list of network addresses. Android blocks that call for apps (error 13), and
Vite crashes. With `127.0.0.1`, Vite does not need that list. If you ever need
other devices to open the site, run `npm run dev -- --host 0.0.0.0`.

### `index.html`

```html
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
```

- `<div id="root"></div>` is the empty box.
- `<script ... src="/src/main.jsx">` loads our JavaScript.
- The `<head>` sets the page title, the description, the favicon (the small
  icon in the browser tab) and the Google Fonts links: **Fraunces** for
  headings, **Inter Tight** for body text, **Caveat** for the handwritten
  notes.

### `src/main.jsx`

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- It finds the `root` box and renders `<App />` inside it.
- `StrictMode` is a React helper. It warns about common mistakes while you
  develop. It does nothing on the live site.
- `import './styles.css'` loads the whole stylesheet. Vite adds it to the page.

### `src/App.jsx`

```jsx
export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Process />
        <Pricing />
        <About />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
```

`App` is the top component. It shows each section in order. `<>...</>` is a
**fragment**: it groups elements without adding an extra `<div>` to the page.

---

## 4. The folders and files

```
my-portfolio/
├── index.html                  Page shell. Loads main.jsx.
├── package.json                Name, scripts, packages.
├── package-lock.json           Exact package versions.
├── vite.config.js              Vite settings (React plugin, host, port).
├── README.md                   This file.
└── src/
    ├── main.jsx                Entry point. Renders <App /> into #root.
    ├── App.jsx                 Puts all sections together in order.
    ├── styles.css              All styling: colors, layout, animation, mobile.
    ├── data/
    │   └── portfolio.js        ALL the content: text, links, prices, projects.
    ├── hooks/
    │   └── useReveal.jsx       Scroll-in animation helper (useReveal, Reveal).
    └── components/
        ├── Nav.jsx             Top bar, links, mobile menu, WhatsApp link.
        ├── Hero.jsx            First screen, stats, moving text strip (Marquee).
        ├── Services.jsx        "What I do" cards.
        ├── Work.jsx            Dark project grid with tag filters.
        ├── Process.jsx         Four steps.
        ├── Pricing.jsx         Three packages.
        ├── About.jsx           Photo block, bio, skill chips, social links.
        ├── Faq.jsx             Questions that open and close.
        ├── Cta.jsx             "Let's build it" contact block.
        └── Footer.jsx          Links, email, local time, copyright.
```

---

## 5. The content file: `src/data/portfolio.js`

This is the only file you edit to change words, links and numbers. It holds
nine lists and objects, and each one is **exported** so components can import it:

| Name | Used by | Holds |
| --- | --- | --- |
| `profile` | Nav, Hero, About, Cta, Footer | Name, initials, role, location, email, WhatsApp number, intro, socials |
| `stats` | Hero | Three numbers under the intro |
| `skills` | About | Skill chips |
| `services` | Services | Six service cards |
| `projects` | Work | Project cards |
| `processSteps` | Process | Four steps |
| `packages` | Pricing | Three price plans |
| `faqs` | Faq | Questions and answers |
| `marqueeItems` | Hero | Words in the moving strip |

Example: one project in the `projects` list.

```js
{
  no: '01',
  title: 'Bloom Store',
  kicker: 'Client project · Online store',
  desc: 'A modern store for a fashion brand with collections, cart and online payment.',
  tag: 'E-commerce',
  domain: 'bloomstore.example.com',
  url: 'https://example.com/',
  hue: 222,
}
```

- `tag` becomes the filter button text. New tags make new buttons by themselves.
- `url` is where "Visit live site" goes.
- `hue` (0–360) sets the color of the fake browser preview. The previews are
  generated from this number. They are not real screenshots.

**Important:** all current text is sample content ("Your Name", projects,
prices, FAQ). Replace it with your real details. Do not change the property
names on the left of the `:` (like `title` or `url`), only the values.

---

## 6. React building blocks, with real examples from this code

**Component** — a JavaScript function that returns JSX. Its name starts with a
capital letter. Example: `Services`.

```jsx
export default function Services() {
  return (
    <section className="section" id="services">
      ...
    </section>
  );
}
```

`export default` makes the function available to other files.

**Import** — how a file uses another file.

```jsx
import { services } from '../data/portfolio.js';   // data (named export)
import { Reveal } from '../hooks/useReveal.jsx';   // a helper component
```

`../` means "go up one folder" (from `components/` to `src/`).
`{ services }` with braces is a **named export**. A name without braces is a
**default export**.

**JSX** — HTML-like code inside JavaScript. Two differences from HTML:

- `class` becomes `className`. `for` becomes `htmlFor`.
- JavaScript goes inside curly braces: `{s.title}`.

```jsx
<h3>{s.title}</h3>
<p>{s.desc}</p>
```

**Render a list with `.map()`** — `.map()` makes a new list. For each item it
returns one piece of JSX.

```jsx
{services.map((s, i) => (
  <Reveal as="article" className="service" key={s.no} style={{ transitionDelay: `${i * 50}ms` }}>
    <h3>{s.title}</h3>
    <p>{s.desc}</p>
  </Reveal>
))}
```

`key` must be unique for each item. React uses it to track items when the list
changes. `i` is the position (0, 1, 2...). The code uses it to make each card
appear a little later: 0ms, 50ms, 100ms...

**Props** — inputs you give to a component. `Reveal` takes props: `as` (which
tag to use), `className`, `children` (what is inside the tag), and the rest.

```jsx
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
```

`as: Tag = 'div'` means: rename the prop `as` to `Tag`, and use `div` if it is
not given. Then `<Tag>` becomes `<article>` or `<div>` or `<li>`.

**State with `useState`** — a value that changes while the page is open. When
state changes, React updates the screen by itself.

```jsx
const [open, setOpen] = useState(false);   // value, setter, starting value
```

In `Faq.jsx`, `open` is the number of the open question. `useState(0)` means
question 0 is open at first. Clicking the same question again sets it to `-1`
(nothing open).

```jsx
onClick={() => setOpen(isOpen ? -1 : i)}
```

In `Work.jsx`, state keeps the active filter:

```jsx
const [active, setActive] = useState('All');
const shown = active === 'All' ? projects : projects.filter((p) => p.tag === active);
```

`filter` keeps only the projects that match. `shown.map(...)` then renders only
those. The button click calls `setActive(t)`, and the grid changes.

In `Nav.jsx`, `open` shows or hides the mobile menu. The class changes with a
ternary operator:

```jsx
className={`nav__toggle ${open ? 'is-open' : ''}`}
```

**Show something only when true** — the `&&` operator.

```jsx
{open && (
  <div className="nav__panel" role="dialog" aria-label="Menu">
    ...
  </div>
)}
```

**Events** — `onClick` runs a function when the user taps or clicks.

```jsx
<button type="button" onClick={() => setActive(t)}>
```

**`useEffect`** — run code after the component appears on screen. Also use it
to clean up when the component goes away.

```jsx
useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}, []);
```

- `window.scrollY > 12` is true after the page scrolls down 12 pixels. Then the
  nav gets the class `nav--scrolled` and gets a background.
- The `return` function removes the listener. This prevents leaks.
- `[]` at the end means: run this effect one time only.

`Footer.jsx` uses `useEffect` with `setInterval` to refresh the local time
every 30 seconds. It uses `Intl.DateTimeFormat` with the `timeZone` from
`profile` (`Africa/Lagos`).

**Custom hook** — `src/hooks/useReveal.jsx` puts React code that we want to use
again into a function whose name starts with `use`.

`useReveal` returns a `ref` (a pointer to a DOM element) and a `visible` flag.
It uses `IntersectionObserver`, a browser tool that tells us when an element
enters the screen. When it enters, `visible` becomes `true` and the element
gets the class `is-visible`. The CSS moves it up and fades it in. Then the
observer stops (`observer.disconnect()`), so it runs one time only.

If the user has "reduce motion" turned on, the hook shows the element at once
without animation.

**A small helper** — `Nav.jsx` exports `waLink()`:

```jsx
export function waLink() {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappText)}`;
}
```

Every WhatsApp button imports this function. Change the number or the message in
one place, and all buttons update. `encodeURIComponent` makes the message safe
for a URL (spaces become `%20`, and so on).

---

## 7. The components, one by one

| File | What it shows | React things it uses |
| --- | --- | --- |
| `Nav.jsx` | Top bar: initials, name, links, "Let's talk" button, mobile menu | `useState`, `useEffect`, list with `.map`, `waLink` |
| `Hero.jsx` | First screen: pill, big title, intro, buttons, stats, drawn browser card, moving strip (`Marquee`) | data import, `Marquee` component with props |
| `Services.jsx` | Six service cards | `.map`, `Reveal` |
| `Work.jsx` | Dark section: filter tabs and project cards | `useState`, `.filter`, `.map`, `Set` for tags, `Reveal` |
| `Process.jsx` | Four numbered steps | `.map`, `Reveal` with `as="li"` |
| `Pricing.jsx` | Three plans; the middle one is highlighted and dark | `.map`, class names from data flags, `Reveal` |
| `About.jsx` | Portrait block with initials, bio, skill chips, social links | `profile`, `skills`, `waLink`, `Reveal` |
| `Faq.jsx` | Question buttons that open one answer at a time | `useState`, `hidden`, `aria-expanded` |
| `Cta.jsx` | Dark contact block with WhatsApp and email buttons | `waLink`, `Reveal` |
| `Footer.jsx` | Big closing line, email, time, link columns, copyright | `useState`, `useEffect`, `setInterval` |

`aria-*` attributes and `role` help screen readers (tools for blind users)
understand the page. They do not change how the page looks.

---

## 8. Styling: `src/styles.css`

One file, about 2050 lines. It starts with **tokens** (named values):

```css
:root {
  --paper: #fafaf7;      /* page background */
  --ink: #0c0d0f;        /* main text */
  --muted: #626772;      /* softer text */
  --border: #e4e5df;
  --blue: #2463eb;       /* accent color */
  --font-display: 'Fraunces', Georgia, 'Times New Roman', serif;
  --font-body: 'Inter Tight', system-ui, sans-serif;
  --font-script: 'Caveat', cursive;
  --radius: 22px;
}
```

Then every rule uses `var(--blue)` and so on. Change a token one time, and it
changes everywhere.

Colors and fonts follow the reference site
(https://www.websyncdigital.com.ng/): warm paper background, near-black ink,
one blue accent, dark sections for Work, Pricing card and CTA, serif headings
with an italic accent word, and small handwritten notes.

**Class names** use a simple pattern: `block__element--modifier`.

- `nav` is the block (the whole top bar).
- `nav__inner` is a part of it.
- `nav--scrolled` is a changed version.

**Order in the file:** tokens, base rules (`body`, headings, links, buttons),
shared pieces (`.container`, `.btn`, `.eyebrow`, `.script`, `.pill`, `.tag-chip`),
`.reveal`, then one section for each component: Nav, Hero, Marquee, Sections,
Services, Work, Process, Pricing, About, FAQ, CTA, Footer.

**Reveal animation** in CSS:

```css
.reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.7s, transform 0.7s; }
.reveal.is-visible { opacity: 1; transform: none; }
```

The element is invisible and a little low. When `useReveal` adds `is-visible`,
the transition slides it into place. `transition-delay` set in JSX makes cards
come in one after the other.

**Marquee** uses `@keyframes marquee` to move the text strip forever.

**Responsive design** — the same page changes for small screens. Three
breakpoints at the end of the file:

| Width | What changes |
| --- | --- |
| `max-width: 1080px` | Some grids become two columns |
| `max-width: 920px` | Desktop nav links hide; the menu button and slide-down panel appear; grids stack |
| `max-width: 640px` | Single column, smaller text and spacing, buttons full width |

`prefers-reduced-motion: reduce` turns off or shortens animations for users who
ask for that in their phone settings.

---

## 9. How the code is compiled and run

### Step 1: install the packages (one time)

```
npm install
```

It reads `package.json`, downloads React and Vite into `node_modules/`, and
writes `package-lock.json`. You run it again only when a new package is added.
The `node_modules` folder is not on GitHub. `.gitignore` lists it, so git
skips it. Do not commit it.

### Step 2: run the dev server

```
npm run dev
```

This runs `vite --host 127.0.0.1 --port 3000`. Vite:

1. Reads `index.html`.
2. Finds `src/main.jsx` and follows every `import`.
3. Converts JSX into normal JavaScript in memory. **No files are written.**
4. Serves the page at `http://127.0.0.1:3000` (same as `http://localhost:3000`).
5. Watches your files. When you save one, it updates the page at once
   (**hot reload**). You do not need to refresh or install again.

Keep the terminal open while you work. To stop the server, press `Ctrl+C`.

### Step 3: build for the live site

```
npm run build
```

This is the real compile step. Vite and Rollup (the bundler inside Vite):

1. Convert all JSX and JavaScript into browser JavaScript.
2. Read every CSS file and join it.
3. Remove unused code and shorten names (**minify**).
4. Join everything into a few files and write them to `dist/`.
5. Add a short hash to each file name, like `index-BX8ospkL.js`. When the code
   changes, the hash changes, so browsers get the new file instead of an old
   saved copy.

Example output:

```
dist/index.html                   1.23 kB
dist/assets/index-CmM75DLe.css   28.66 kB
dist/assets/index-BX8ospkL.js   246.94 kB
✓ built in 1.49s
```

`dist/` is the complete static site: HTML, CSS and JavaScript only. It needs
no Node.js on the server. You can upload it to any host. `.gitignore` keeps
`dist/` out of GitHub because it is made again by `npm run build`.

### Step 4 (optional): test the built site

```
npm run preview
```

Vite serves `dist/` at `http://127.0.0.1:3000`, so you can check the built
version before you upload it.

**Script names:** `dev`, `build`, `preview`. There is no `start` script. That
is why `npm start` says "Missing script: start".

---

## 10. How I built it, step by step

1. **Looked at the example site** (https://www.websyncdigital.com.ng/) and wrote
   down its main ideas: warm paper background, dark ink, one blue accent,
   serif headings with an italic accent word, dark Work grid, pricing cards,
   FAQ list, reveal-on-scroll, moving strip.
2. **Chose the tools:** Vite 7, React 19, plain CSS (no CSS framework), fonts
   from Google Fonts. Plain CSS was chosen so a beginner can read every rule.
3. **Made the starting files:** `package.json`, `vite.config.js`,
   `index.html`, `src/main.jsx`, `src/App.jsx`. Next I checked that they run.
4. **Put all content in one file:** `src/data/portfolio.js`, with sample
   projects, services, steps, prices, FAQ and placeholder identity.
5. **Built components one by one:** first Work, Services, Process and Pricing,
   then Nav, Hero, About, Faq, Cta and Footer. `App.jsx` shows them in order:
   Hero, Services, Work, Process, Pricing, About, Faq, Cta, with Nav above and
   Footer below.
6. **Wrote `src/styles.css`:** tokens first, then base rules, then one block
   for each component, then the three mobile breakpoints.
7. **Added the scroll reveal:** `useReveal` and `Reveal` in `src/hooks/`.
8. **Tested:** ran `npm run build` (it passed, 41 modules), ran `npm run dev`,
   opened the site on desktop and phone sizes, and fixed two bugs I saw: the
   portrait block had a broken dark gradient, and the mobile menu needed a
   check that links close it.
9. **Saved it:** added `.gitignore`, made a zip (`my-portfolio.zip`) for
   download, then pushed the files to GitHub in commits:
   https://github.com/softthedev/my-portfolio
10. **Fixed the phone problem:** the first config used host `0.0.0.0`. On an
    Android phone, Vite crashed with `uv_interface_addresses ... error 13`
    because Android blocks the network list call. I changed the host to
    `127.0.0.1` in `package.json` and `vite.config.js` and pushed the fix.

After that you cloned the repo on your phone, ran `git pull`, `npm run dev`,
and opened `http://localhost:3000`.

---

## 11. How to change your content

1. Open `src/data/portfolio.js` in Acode (or on GitHub).
2. Change the values: your name, initials, role, email, WhatsApp number
   (country code + number, no `+`), social links, projects, prices, FAQ.
3. Save the file.
4. If `npm run dev` is running, look at the browser. The page changes at once.
5. To save the change on GitHub too (on the phone, inside `my-portfolio`):

```
git add .
git commit -m "Update my real details"
git push
```

If you edit on the GitHub website instead, run `git pull` on the phone to get
the change into your local folder.

Small style changes (colors, spacing, fonts) are in the tokens at the top of
`src/styles.css`.

---

## 12. Commands you will use

| Command | What it does |
| --- | --- |
| `npm install` | Download the packages. Run once after cloning or when packages change. |
| `npm run dev` | Start the local site at `http://127.0.0.1:3000`. |
| `npm run build` | Make the `dist/` folder for a live site. |
| `npm run preview` | Serve the built `dist/` folder to test it. |
| `git status` | Show changed files. |
| `git add .` | Choose all changes for the next commit. |
| `git commit -m "message"` | Save a snapshot with a short message. |
| `git push` | Send commits to GitHub. |
| `git pull` | Get new commits from GitHub. |

---

## 13. Problems and fixes

| Message or problem | Cause and fix |
| --- | --- |
| `Missing script: "build"` or `"start"` | You are in the wrong folder. The prompt shows `~`, not `~/my-portfolio`. Run `cd` to the folder that holds `package.json`. The scripts are `dev`, `build`, `preview`; there is no `start`. |
| `uv_interface_addresses returned Unknown system error 13` | Android blocks Vite's network list call when the host is `0.0.0.0`. Already fixed: host is `127.0.0.1`. |
| Raw code or an empty page in the browser | You opened `index.html` from the file list. Open `http://localhost:3000` after `npm run dev` instead. |
| `Port 3000 is already in use` | An old dev server is still running. Press `Ctrl+C` in the other terminal, or run `npm run dev -- --port 3001`. |
| `git pull` stops on `package-lock.json` | Run `git checkout -- package-lock.json`, then `git pull` again. |
| `git: not found` | Git is not in your terminal. Download the ZIP from GitHub instead. |
| Site is slow or the page is blank after a change | Look at the terminal. The error message shows the file and line. Fix it and save again. |

---

## 14. What to learn next

In this order:

1. **HTML** — tags, attributes, links, images.
2. **CSS** — selectors, the box model, flexbox, grid, media queries. Read
   `src/styles.css` and change small values to see what happens.
3. **JavaScript** — variables (`const`, `let`), functions, arrays, objects,
   conditions, `.map`, `.filter`. Most of the React code here uses only these.
4. **React** — components, props, state, `useEffect`, lists.

When you know these, read `Services.jsx` first (the simplest section), then
`Work.jsx` (state and filters), then `Nav.jsx` (state, effects and the menu).
