# My Portfolio — HTML, CSS and JavaScript, explained from the start

This is my personal portfolio website. It is built with plain **HTML, CSS and
JavaScript**. There is no React, no npm and no build step. Open `index.html`
and the site works.

The design and the words are the same as the React version. The React code is
not lost: it is saved on a branch called `react-version` in this repo.

This file explains the whole project in simple words: the files, how the page
works, and how to change it. It is written for a beginner. You do not need to
know JavaScript to read it.

---

## 1. The short version

When the page opens, this happens:

1. The browser reads `index.html` from top to bottom. It shows the top bar, the
   first screen, services, work, process, pricing, about, FAQ, contact and the
   footer. All the text of those cards is in that one file.
2. `css/style.css` gives everything its color, size, spacing and animation.
3. At the bottom of `index.html` there are two script tags:
   - `js/data.js` holds my name, initials, email, WhatsApp number, intro and
     social links.
   - `js/main.js` fills in those details and makes the page work:
     it puts my name and contact links on the page, opens and closes the phone
     menu, adds a background to the top bar after scrolling, fades sections in,
     builds the project filter, opens and closes the FAQ answers, and shows the
     year and the local time in the footer.

That is the whole site. Everything else is detail.

---

## 2. How to open it

**On the phone (Acode or your file manager):**

1. Open the `my-portfolio` folder.
2. Tap `index.html`.
3. Choose Chrome (or any browser).

There is no server, no `npm install` and no `npm run dev`. The page works
straight from the folder. Keep the `css/` and `js/` folders next to
`index.html`, because the page looks for them.

**On a computer:** double-click `index.html`.

**On the internet (GitHub Pages):** see section 13. Do not use the GitHub page
that shows the code. Use the Pages link: it opens the real page.

The fonts come from Google Fonts, so they need the internet. Offline, the page
uses Georgia and the system fonts. It still works.

---

## 3. The files

```
my-portfolio/
├── index.html          The page: every section and its text.
├── css/
│   └── style.css       The look: colors, layout, phone rules.
├── js/
│   ├── data.js         My details: name, email, WhatsApp, socials.
│   └── main.js         The behaviour: menu, filters, FAQ, clock.
├── README.md           This file.
├── ROADMAP.md          My 5-project plan.
└── guides/             Extra guides (the weather app).
```

Where to change what:

| I want to change | File |
| --- | --- |
| Name, initials, role, city, email, WhatsApp number, WhatsApp message, intro, availability, social links, time zone | `js/data.js` |
| First-screen title, the three numbers, service cards, projects, process steps, prices, FAQ, skill chips | `index.html` |
| Colors, fonts, spacing, round corners | `css/style.css` (the `:root` block at the top) |
| What the buttons, menu and clock do | `js/main.js` |

---

## 4. What changed from the React version

| React version (old) | This version (now) |
| --- | --- |
| Needed Node.js, `npm install`, a dev server (`npm run dev`) and a build (`npm run build`) | Needs only a browser. Open `index.html` |
| One component file per section (`Nav.jsx`, `Hero.jsx`, ...) | One `index.html` with all sections in order |
| Content in `src/data/portfolio.js` | Personal details in `js/data.js`; card text in `index.html` |
| React did the menu, filters, FAQ and animations with state and effects | Plain JavaScript in `js/main.js` does the same work |

Why: I am still learning JavaScript. This version needs only HTML, CSS and
JavaScript, and I can read every line. The old React files are on the
`react-version` branch. When I learn React, I can compare the two.

---

## 5. The course I follow

- **Playlist:** Bro Code, "JavaScript tutorial for beginners" (80 videos):
  https://youtube.com/playlist?list=PLZPZq0r_RZOO1zkgO4bIdfuLpizCeHYKv

Watch in order. Use this site as practice: every main topic appears in the
code. The numbers below are the video numbers.

| Topic in this project | Where it is used | Video |
| --- | --- | --- |
| Variables (`let`, `const`) | `main.js`, `data.js` | #2, #6 |
| Numbers and Math | card numbers, year | #3, #8 |
| Strings (text) and joining text | `waLink`, `renderSocials` | #14, #15, #16 |
| `if / else` and comparisons | menu, FAQ, filters | #10 |
| Functions | `waLink`, `fillProfile`, all `init...` functions | #22 |
| Arrays | `profile.socials`, `tags` | #25 |
| `forEach` (do something for each item) | filters, socials, reveal | #32 |
| `filter` (keep matching items) | idea behind the project filter | #34 |
| Arrow functions (`=>`) | shorter way to write the callbacks here | #37 |
| Objects | `profile`, one project | #38 |
| Arrays of objects | `profile.socials` | #48 |
| The Date object | footer year and time | #51 |
| The DOM (the page as JS sees it) | all `document...` lines | #63 |
| Finding elements (`querySelector`) | top of every function | #64 |
| Creating and adding HTML | filter buttons, social links | #66 |
| Click and scroll events | menu, FAQ, nav background | #67 |
| Show and hide HTML | project cards, FAQ answers | #69 |
| `classList` and attributes | `is-open`, `is-visible`, `aria-*` | #71 |

**Not in the playlist** (explained in section 8): `encodeURIComponent`,
`dataset` and `data-*` attributes, `IntersectionObserver`, `matchMedia`,
`setInterval`, `Intl.DateTimeFormat`, `hidden` as a property, and `aria-*`
attributes.

`localStorage` is not in the playlist either (the closest video is #78,
cookies). This version does not use it.

---

## 6. HTML from zero

HTML is the text of the page inside **tags**. A tag is a name inside angle
brackets. Most tags come in pairs: an opening tag and a closing tag. The
opening tag, its content and the closing tag together are an **element**.

```html
<a href="#work" class="btn btn--ghost">Explore my work</a>
```

- `a` is the tag name. This element is a link.
- `href="#work"` and `class="btn btn--ghost"` are **attributes**. They give
  extra information.
- `Explore my work` is the text the visitor sees.
- Attributes sit in the opening tag only.

**Three kinds of names in the class attribute:**

- `class="service"` is for CSS. Many elements can share one class. CSS uses a
  dot: `.service { ... }`.
- `id="work"` is for a jump link and for JavaScript. An id must be unique on the
  page. A link `href="#work"` jumps to the element with `id="work"`. CSS uses
  `#work`, but I almost never style by id.
- `data-*` attributes are my own labels for JavaScript. The browser does not
  use them. Examples in this site:
  - `data-reveal`: fade this in when it is reached.
  - `data-tag="Business"`: the project filter group.
  - `data-profile="name"`: put `profile.name` here (from `data.js`).
  - `data-wa`: this link goes to WhatsApp.
  - `data-email`: this link goes to my email.
  - `data-socials` and `data-socials="arrow"`: add the social links here.
  - `data-nav`, `data-nav-toggle`, `data-nav-panel`: the top bar, the menu
    button and the menu panel.
  - `data-filters`: the box where the filter buttons are added.
  - `data-year` and `data-time`: the year and the clock in the footer.

A `data-wa` attribute with no value has an empty string as its value. That is
normal HTML.

**The page skeleton:**

```html
<!doctype html>
<html lang="en">
  <head>
    ... title, description, fonts, CSS link ...
  </head>
  <body>
    ... everything the visitor sees ...
    <script src="js/data.js"></script>
    <script src="js/main.js"></script>
  </body>
</html>
```

`<head>` holds information about the page. `<body>` holds what you see. The
CSS file is linked in the head:

```html
<link rel="stylesheet" href="css/style.css" />
```

**Tags I use in `index.html`:**

| Tag | What it is |
| --- | --- |
| `<header>`, `<main>`, `<section>`, `<footer>` | Big page areas: top bar, the main content, one section, the footer |
| `<nav>` | A group of navigation links |
| `<article>` | One independent card (a service, a project, a price plan) |
| `<h1>`, `<h2>`, `<h3>`, `<h4>` | Headings, from the biggest (`h1`) to smaller |
| `<p>` | A paragraph |
| `<a>` | A link |
| `<button>` | A button that runs JavaScript |
| `<span>` | A small piece of text with no line break |
| `<strong>`, `<em>` | Bold and italic words |
| `<ul>`, `<ol>`, `<li>` | Bullet list, numbered list, one item |
| `<dl>`, `<dt>`, `<dd>` | A list of name and value pairs (the three numbers on the first screen) |
| `<small>` | Small text |
| `<div>` | A box that groups other elements for layout |

**Special characters (entities):** some characters are written with a code so
the browser never confuses them with HTML.

| Code | Shows | Where |
| --- | --- | --- |
| `&amp;` | & | "Design & Build" |
| `&rsquo;` | ’ | "Let’s talk" |
| `&middot;` | · | "Client project · Online store" |
| `&ndash;` | – | "5–7 days" |
| `&#8599;` | ↗ | arrow on buttons and links |
| `&#8600;` | ↘ | arrow on two buttons |
| `&#10035;` | ✳ | star in the moving strip |
| `&#10003;` | ✓ | tick in the price lists |

**Comments** are notes for humans. The browser ignores them.

```html
<!-- TODO: change these numbers to real ones you can prove. -->
```

A comment cannot contain `--` inside it. (So do not write two hyphens in a
comment.)

**The `hidden` attribute** hides an element. The FAQ answers 2–6 have `hidden`
in the HTML, so only answer 1 shows at the start. JavaScript removes or adds
the attribute when you click a question.

**The `aria-*` attributes and `role`** help screen readers (tools for blind
users). They do not change how the page looks.

- `aria-hidden="true"` on the big browser picture: it is decoration, skip it.
- `aria-label="Main"` on the menu: a name for screen readers.
- `aria-expanded="true|false"` on the menu button and FAQ buttons: says open or
  closed.
- `aria-controls="faq-panel-2"`: says which element this button opens.
- `role="tablist"` / `role="tab"`: tells the filter buttons are tabs.

**Why `data-reveal` instead of `class="reveal"`?** The CSS class `.reveal`
starts invisible (`opacity: 0`) and waits for JavaScript to add `is-visible`.
If JavaScript breaks, a normal `class="reveal"` would leave the whole page
blank. Here the HTML only has `data-reveal`. `main.js` adds the `reveal`
class, and only if it is running. Without JavaScript, the text stays visible.

---

## 7. CSS from zero

CSS is a list of **rules**. A rule has a **selector** (what to style) and
**declarations** (what it looks like).

```css
.service h3 {
  font-size: 1.6rem;
  margin-bottom: 12px;
}
```

- `.service h3` means: every `h3` inside an element with class `service`.
- `font-size: 1.6rem;` is one declaration. `rem` is a size based on the text
  size of the page.
- Declarations go inside curly braces and end with a semicolon.
- The file has 14 big parts. The comments `/* ==== Nav ==== */` and so on
  mark each part. They follow the same order as `index.html`.

**1. Variables (tokens).** At the top of `style.css`:

```css
:root {
  --paper: #fafaf7;      /* page background */
  --ink: #0c0d0f;        /* main text */
  --blue: #2463eb;       /* the one accent color */
  --radius: 22px;        /* round corners */
  --font-display: 'Fraunces', Georgia, serif;
}
```

`--blue` is a name I gave to a value. Every rule writes `var(--blue)`.
Change the value one time and every blue thing changes.

**2. The box model.** Every element is a box: content, then `padding`
(space inside), then `border`, then `margin` (space outside).
`box-sizing: border-box` makes the padding and border count inside the width,
so sizes are easy to predict.

**3. Flexbox.** `display: flex` puts children in a row or column and shares the
space. Examples: `.nav__inner` (logo, links and button in one row),
`.btn` (text and arrow), `.hero__stats` (the three numbers), `.footer__cols`.

```css
.nav__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 78px;
}
```

**4. Grid.** `display: grid` makes columns. Examples:

- `.services` and `.work__grid`: `grid-template-columns: repeat(3, 1fr)` means
  three equal columns.
- `.hero__grid`: `1.04fr 0.96fr` means two columns, the first a little wider.
- `.pricing`, `.steps`, `.about`, `.faq` also use grid.

**5. Position.** The top bar is `position: fixed`, so it stays on top when the
page scrolls. The cards in the hero picture are `position: absolute` inside
`.hero__stage`, so they sit on top of each other when you change `top`,
`right`, `bottom` or `left`.

**6. Hover and transitions.** `:hover` applies when the finger or mouse is on
an element. `transition` makes a change smooth instead of instant.

```css
.service {
  transition: transform 0.35s var(--ease), box-shadow 0.35s var(--ease);
}
.service:hover {
  transform: translateY(-6px);
}
```

**7. The reveal animation.** `main.js` adds `reveal` to every `[data-reveal]`
element. That class makes it invisible and 26px lower. When the element comes
into view, `main.js` adds `is-visible`, and the transition slides it up.

```css
.reveal { opacity: 0; transform: translateY(26px); transition: opacity 0.75s, transform 0.75s; }
.reveal.is-visible { opacity: 1; transform: none; }
```

The `style="transition-delay: 50ms"` on cards makes each card 50ms later than
the one before. That is why they come in one by one.

**8. The preview color of each project (a custom property).**
`--h` is a custom property, like the tokens at the top, but set on one
element:

```html
<div class="project__preview" style="--h: 222">
```

```css
background: linear-gradient(165deg, hsl(var(--h) 45% 24%), hsl(var(--h) 35% 11%));
```

`hsl` is hue, saturation, lightness. The hue is a number from 0 to 360 (0 red,
120 green, 222 blue, 280 purple). Change `--h: 222` to another number and the
fake browser preview changes color. That is all it does.

**9. The moving strip (marquee).** The list of words is written two times in
the HTML. The CSS moves the strip from 0 to -50% (one full copy) and repeats
forever, so there is no jump.

```css
.marquee__track { animation: marquee 32s linear infinite; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
```

Hovering (or holding) on the strip pauses it.

**10. Why `.project[hidden] { display: none; }`?** The HTML `hidden` attribute
normally hides an element. But `.project` also has `display: flex`, and my CSS
beats the browser’s default. So the filter needs one extra rule that says: a
project with `hidden` is not shown.

**11. The phone menu.** In the HTML, `.nav__panel` is always there. The rule
`.nav__panel { display: none; }` hides it. Inside the `max-width: 920px` media
query, `.nav__panel.is-open { display: flex; ... }` shows it as a full-screen
panel under the bar. `main.js` adds and removes the class `is-open`. The
desktop links hide at the same width and the square menu button appears.

**12. Media queries.** The page changes for small screens at the bottom of the
CSS file:

| Width | What changes |
| --- | --- |
| `max-width: 1080px` | Services and projects: 2 columns. Steps: 2 columns |
| `max-width: 920px` | Desktop links hide; menu button and panel appear; hero, pricing, about, FAQ, footer go to 1 column |
| `max-width: 640px` | Cards and steps: 1 column; smaller text and spacing |

**13. Reduced motion.** `@media (prefers-reduced-motion: reduce)` turns off the
moving strip, smooth scrolling, the reveal and the other transitions for people
who turn animations off in their phone settings.

**Try it:** change `--blue: #2463eb` to `--blue: #d9480f` (orange). Refresh.
Everything blue is now orange. Change `--radius: 22px` to `--radius: 4px`.
Refresh. Cards and buttons get sharp corners. Change both back.

---

## 8. JavaScript from zero

JavaScript makes the page react. The two files are loaded at the end of
`index.html`:

```html
<script src="js/data.js"></script>
<script src="js/main.js"></script>
```

They are at the end because the script must find the HTML first. `data.js` is
first because `main.js` uses `profile` from it. The scripts are ordinary
scripts, not modules, so the folders work from `file://` too.

**Comments:** `//` makes the rest of the line a note for humans. The browser
ignores it. Every function in `main.js` has a comment above it.

**Variables:** a name that holds a value. `const` means the value cannot be
replaced later. `let` means it can change. (Video #2, #6.)

```js
const key = el.dataset.profile;   // cannot be replaced
let html = '';                    // we add to it below
```

**Strings (text):** inside single or double quotes. `+` joins strings.
(Video #14–16.)

```js
return 'https://wa.me/' + profile.whatsapp + '?text=' + encodeURIComponent(profile.whatsappText);
```

**Numbers and Math:** used for the clock refresh time (`30000`) and the year.
(Video #3, #8.)

**`if / else` and comparisons:** `===` means "is exactly equal to". `>` is
"greater than". `!` means "not". (Video #10.)

```js
if (!wasOpen) { ... }       // if it was not open
if (entry.isIntersecting) { ... }
```

**Functions:** a named block of code that runs when you call it. The values in
the brackets are inputs; `return` sends a value back. (Video #22.)

```js
function waLink() {
  return 'https://wa.me/' + ...;
}
```

`waLink()` calls it. A function inside another function is called a helper
(`setMenu`, `closeItem`, `showProjects`). The `function initMenu() { ... }`
functions are not called until the last lines of the file. That keeps the
order clear.

**Arrays:** an ordered list in square brackets. (Video #25.)

```js
const tags = ['All'];
tags.push(tag);          // add to the end
tags.includes(tag)       // true or false
```

`forEach` runs the callback one time for each item. (Video #32. The callback
here is written with `function (card) { ... }`; an arrow function
`(card) => { ... }` is the same thing in a shorter form, video #37.)

```js
cards.forEach(function (card) {
  const tag = card.dataset.tag;
  if (!tags.includes(tag)) { tags.push(tag); }
});
```

`filter` keeps the items that pass a test (video #34). The old React code used
`filter` to keep the matching projects. This plain version does the same job in
another way: it shows or hides the HTML cards with the `hidden` attribute.

**Objects:** a box with named values in curly braces. (Video #38.)

```js
const profile = {
  name: 'Your Name',
  email: 'hello@example.com',
  ...
};
```

Two ways to read a value: `profile.name` (dot) or `profile[key]` (brackets,
when the key is in a variable). `fillProfile` uses the bracket form:

```js
const key = el.dataset.profile;   // for example "name"
el.textContent = profile[key];    // profile["name"] is profile.name
```

**Arrays of objects:** a list where each item is an object. (Video #48.)

```js
socials: [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'X', href: 'https://x.com/' },
]
```

`profile.socials[0].label` is `'GitHub'`: the first item, its `label`.

### The DOM (the page in JavaScript)

The DOM is the page as a tree of objects. JavaScript changes the page by
changing this tree, not the file on disk. (Video #63.)

**Find elements:** (Video #64.)

```js
const toggle = document.querySelector('[data-nav-toggle]');   // the first match
const cards = document.querySelectorAll('.project');          // all matches
```

- `document.querySelector('...')` finds the first element that matches and
  returns it.
- `document.querySelectorAll('...')` finds all of them and returns a list.
- `'[data-wa]'` selects elements that have the `data-wa` attribute.
- `'.project'` selects elements with class `project`.

**Change an element:**

```js
el.textContent = profile[key];         // safe text (no HTML inside)
box.innerHTML += html;                 // HTML from a string
link.href = waLink();                  // the link target
card.hidden = !show;                   // true hides, false shows
item.classList.add('is-open');         // add a class (video #71)
item.classList.remove('is-open');      // remove a class
panel.classList.toggle('is-open', open);           // add or remove
const isOpen = panel.classList.contains('is-open'); // true or false
toggle.setAttribute('aria-expanded', open);        // set any attribute
const key = el.dataset.profile;        // reads the data-profile attribute
```

`classList.toggle('nav--scrolled', window.scrollY > 12)` has a second
argument. If it is true, the class is added. If it is false, the class is
removed. `window.scrollY > 12` is true after the page scrolls down more than
12 pixels.

`textContent` treats everything as plain text. `innerHTML` reads the text as
HTML: tags become real elements. Use `textContent` for names and text, and
`innerHTML` only for HTML strings I build myself.

**Create new elements:** (Video #66.)

```js
const button = document.createElement('button');
button.type = 'button';
button.className = 'filter';
button.textContent = tag;
filterBox.appendChild(button);
```

`createElement` makes the element in memory. It does not show until
`appendChild` puts it in the page. The filter buttons in the Work section are
made this way.

**Events:** (Video #67.)

```js
toggle.addEventListener('click', function () {
  ...
});
```

This says: when this element is clicked, run this function. The same idea is
used for the `scroll` event on `window`:

```js
window.addEventListener('scroll', onScroll, { passive: true });
```

`{ passive: true }` is a small promise that the function will not block the
scroll. The browser can scroll at full speed.

**The six behaviors, in short:**

1. `fillProfile()` and `renderSocials()`: fill the name, initials, intro,
   email and WhatsApp links from `data.js`, and add the social links. Edit
   `data.js` one time and every place on the page changes.
2. `initMenu()`: the button toggles `is-open` on the panel, the button and the
   logo. The class turns the panel into a full-screen menu on phones.
   `document.body.style.overflow = 'hidden'` stops the page behind the menu
   from scrolling while it is open. Tapping a link in the panel closes the
   menu.
3. `initNavScroll()`: after 12 pixels of scrolling, the bar gets the class
   `nav--scrolled` and a soft background appears.
4. `initReveal()`: watches every `[data-reveal]` element with
   `IntersectionObserver` (a browser tool not in the playlist). When one
   enters the screen, it adds `is-visible` and stops watching it. If the phone
   asks for less motion, everything is shown at once.
5. `initFilters()`: reads `data-tag` from each project card, builds the filter
   buttons (one per tag, plus "All"), and on a click sets the active button and
   hides the cards that do not match.
6. `initFaq()`: on a click it closes every item, then opens the clicked one
   (unless it was already open). `hidden` hides the answer. `aria-expanded`
   says open or closed.
7. `showYear()` and `initTime()`: `new Date()` is the date and time now.
   `getFullYear()` is the year. `Intl.DateTimeFormat` with `timeZone` gives the
   time in my city. `setInterval(showTime, 30000)` runs the time again every
   30 seconds.

**When JavaScript breaks:** one wrong character can stop the whole file. The
HTML still shows (because of the `data-reveal` trick above), but the buttons do
not work. How to find it:

- On a computer: open the page, right-click, choose Inspect, open the Console
  tab. The red line shows the file and line number.
- On a phone without a console: in Acode, look at the red marks first. Then
  put `//` in front of the function calls at the end of `main.js` (from
  `fillProfile();` down to `initTime();`), refresh, and add them back one per
  refresh. The call that breaks the page is near the error.

---

## 9. CHECK list (do this after you open the page)

1. The page opens with the warm white background, the serif headings and the
   blue accent. No plain unstyled text. (If it is plain text, the CSS file was
   not found: keep `css/` next to `index.html`.)
2. Top bar: `YN` mark and `Your Name`. At the top there is no bar background.
   After a little scroll, the bar gets a soft background and a line under it.
3. First screen: the pill "Open for projects · Web Developer & Designer", the
   big title with blue italic words, two buttons, three numbers, the tilted
   browser picture, the blue "Let's talk" card, and the moving strip at the
   bottom. Hold on the strip: it pauses. Let go: it moves again.
4. On a phone width: the desktop links are gone and the square menu button is
   there. Tap it: the button becomes an X and the panel slides down. Tap
   "Pricing": the menu closes and the page jumps to Pricing. Open it again;
   the page behind the menu does not scroll.
5. Services: 6 cards. Each one fades up when you scroll to it. Hover a card:
   it lifts, and the arrow turns blue.
6. Work (dark section): five filter buttons: All, E-commerce, Business,
   Software, Portfolio. All shows 6 cards. Business shows 2 (Peak Fitness and
   North Café). Software shows 2. E-commerce shows 1. Portfolio shows 1.
   All brings back 6.
7. Each project card has a colored browser preview (Bloom Store is blue,
   Peak Fitness orange, Kora Dashboard green, North Café yellow, Nova Agency
   purple, Learnly blue-green), one chip with the tag and "Visit live site".
   For now that last link opens example.com in a new tab.
8. Process: 4 numbered steps. Pricing: 3 cards, the middle one dark and a
   little higher on wide screens. Every plan button opens WhatsApp with the
   message from `data.js`.
9. About: the dark portrait block with `YN` and the "Open for projects" badge,
   the "Nice to meet you!" note, 10 skill chips, and three social links
   (GitHub, LinkedIn, X) that open in a new tab.
10. FAQ: the first answer is open. Tap question 2: question 1 closes and 2
    opens. Tap 2 again: it closes and all answers are closed. Only one answer
    is open at a time. The plus icon turns into an X on the open question.
11. Contact (dark block): "Start a conversation" opens WhatsApp. "Send me an
    email" opens your mail app with `hello@example.com`.
12. Footer: your email, "WhatsApp me", the time ("It is 22:05 in Lagos,
    Nigeria"), the year, the three social links with arrows, and "Back to top"
    which jumps to the top.
13. Phone width: cards and steps sit in one column. Nothing sticks out to the
    side. There is no sideways scrolling.

---

## 10. Explain it back (answer in your own words)

1. Which file holds your email and WhatsApp number? Why do all the WhatsApp
   buttons change when you edit that one file?
2. What is `data-tag="Business"` in a project card for, and how does the filter
   use it? What happens when you add a card with a new tag?
3. What does `main.js` add to each `[data-reveal]` element, and why is the text
   still visible when JavaScript is broken?
4. In `classList.toggle('nav--scrolled', window.scrollY > 12)`, what does the
   second argument do?
5. How does the FAQ open one answer and close the others? Which attribute hides
   an answer?
6. Why do we need `.project[hidden] { display: none; }` when HTML has a
   `hidden` attribute?
7. What is the difference between `textContent` and `innerHTML`? Which one
   does `fillProfile` use, and why?

---

## 11. TODO list for me (I do these myself, once I understand the code)

The placeholders are still in the files on purpose. I will change them myself.

- [ ] `js/data.js`: name, initials, role, location, timeZone, email, whatsapp
      (country code + number, no plus sign, no spaces), whatsappText, intro,
      availability and the three social links.
- [ ] `index.html` head: the `<title>`, the description and the letter `Y` in
      the favicon.
- [ ] First screen: the big title in my own words. The three numbers: use real
      ones, or delete the ones I cannot prove.
- [ ] Services: keep only what I can really do. Delete or change the others.
- [ ] Work: replace the 6 sample projects with real work. Change `data-tag`,
      the hue number, the title, kicker, description, domain, the tag chip and
      the "Visit live site" link (`https://example.com/` now). Until I have
      real projects, show fewer, not fake ones.
- [ ] Pricing: real prices, or remove the section.
- [ ] FAQ: real answers.
- [ ] Skill chips in About: only real skills.
- [ ] Publish on GitHub Pages (section 13) and put the live link on my GitHub
      profile and LinkedIn.

---

## 12. Your turn (small tasks, in order)

1. In `css/style.css`, change `--blue: #2463eb` to another color. Refresh. How
   many places changed from one edit?
2. In `js/data.js`, change `whatsappText` to
   `Hi, I need a website for my shop.` Refresh and tap any WhatsApp button.
   The message in WhatsApp is new, in all 9 buttons.
3. In `index.html`, copy one `<article class="project">` block (from the
   opening tag to its closing `</article>`). Change `data-tag="Landing Page"`
   (a new tag), the title, the text, the hue number (`--h: 120`) and the
   number `01`. Refresh: a new filter button "Landing Page" appears by itself.
   Then delete the copy.
4. In `js/main.js`, change `window.scrollY > 12` to `> 120`. Refresh and
   scroll: the bar background appears later. Change it back.
5. In `js/main.js`, change `threshold: 0.12` to `0.5`. Refresh and scroll
   slowly: cards fade in only when half of the card is on screen. Change it
   back.
6. In `js/main.js`, change `'en-GB'` to `'en-US'` in `showTime`. Refresh: the
   time changes from 24-hour to AM/PM. Remove the `'en-US'` line and refresh
   again.
7. In `js/data.js`, change `timeZone` to `'Europe/London'` and refresh: the
   footer time changes to London time. Change it back to `'Africa/Lagos'`.

---

## 13. Commands you will use

There are no npm commands now. Only git, to save and share.

| Command | What it does |
| --- | --- |
| `git status` | Show changed files |
| `git add .` | Choose all changes for the next commit |
| `git commit -m "message"` | Save a snapshot with a short message |
| `git push` | Send commits to GitHub |
| `git pull` | Get new commits from GitHub |

**Make the site live with GitHub Pages (one time):**

1. Push this repo to GitHub (`softthedev/my-portfolio`).
2. Open https://github.com/softthedev/my-portfolio/settings/pages
3. Under "Build and deployment": Source = **Deploy from a branch**.
4. Branch = **main**, folder = **/ (root)**. Press **Save**.
5. Wait 1–2 minutes. The page shows "Your site is live at
   https://softthedev.github.io/my-portfolio/". Open it.

After that, every `git push` to `main` updates the live site in about a minute.

---

## 14. Problems and fixes

| Problem | Cause and fix |
| --- | --- |
| The page has no colors or layout, just plain text | `css/style.css` was not found. Keep `css/` next to `index.html`. Check the link: `href="css/style.css"`. |
| The menu button does nothing, no filter buttons | `js/data.js` or `js/main.js` was not found, or a script has an error. Keep `js/` next to `index.html`. Look for red marks in Acode. |
| Text shows, but buttons, filters and clock do nothing | An error in `main.js` stopped the file. Find the error (Console on a computer; on a phone comment out the calls at the end of `main.js` and add them back one by one). |
| A filtered project never comes back on "All" | The CSS rule `.project[hidden] { display: none; }` was removed. Put it back. |
| WhatsApp opens with no message, or the wrong number | `whatsapp` must be only digits: country code and number, no `+`, no spaces. Check `whatsappText` too. |
| Footer time shows `--:--` and the year never changes | `main.js` did not run. Check the script tags at the end of `<body>` and the errors. |
| The menu stays open after tapping a link | The code that closes the menu on link taps was removed in `initMenu`. |
| Fonts look plain (Times / system font) | No internet for Google Fonts. Connect and refresh. |
| `git pull` stops: local changes would be overwritten | You edited files on the phone. `git add .`, `git commit -m "My changes"`, then `git pull`. Or check `git status` first. |
| Old React files (`src/`, `package.json`) are still in my folder | They were removed from the repo on GitHub. After `git pull` they are gone. A `node_modules` folder may stay on the phone; delete it, it is not needed: `rm -rf node_modules`. |
| GitHub Pages link shows 404 right after saving | Wait 1–2 minutes and refresh. Check Settings → Pages shows "Your site is live at ...". |

---

## 15. What comes next

1. Do the TODO list and the "Your turn" tasks.
2. Answer the 7 explain-back questions and send them to me.
3. Continue the Bro Code JavaScript playlist (to video #80).
4. Build the weather app: start with `guides/01-weather-app.md`. That guide is
   written for React. You can do it after the JavaScript basics; ask me to
   rewrite it in plain JavaScript first if you want.
5. Later, when you learn React: the old version is on the branch
   `react-version`. Compare `src/components/Hero.jsx` with the hero in
   `index.html`.
6. Then Job Trace (MERN), from `ROADMAP.md`.
