# Project 1 guide — Weather app

This guide builds the first project in [ROADMAP.md](../ROADMAP.md), step by step.
Follow the steps in order. Do not skip a CHECK.

---

## How to use this guide

Every step has the same shape:

- **DO** — the action you take.
- **CODE** — the full file to type.
- **CHECK** — how you know the step worked.
- **WHY** — what the code means, in one or two sentences.

Five rules:

1. **Type the code.** Do not copy and paste. Your fingers learn by typing.
2. **Stop at every CHECK.** If a CHECK fails, fix it before you go on.
3. **One folder, one project.** Do not put this code inside `my-portfolio`.
4. **Keep each session short.** 45–60 minutes. One or two steps per session.
5. **Send me a message at every CHECKPOINT.** Send a screenshot or the output text. I will confirm or help you fix it.

The guide has 14 steps and 4 checkpoints. It takes about 8 to 10 short sessions on a phone.

The code in this guide was built and tested. It compiles, and the API returns real data. If your code fails, the cause is a typing error, a wrong folder, or a network problem. Read the first line of the error message.

---

## What you are building

A small app with one screen:

- A title and one line that explains the app.
- A search box. Type a city name, press Search.
- A loading message while the data comes.
- An error message when the city is not found or the internet is off.
- A card for the current weather: place, temperature, condition, feels like, humidity, wind.
- A list for the next 5 days: day name, condition, high and low.
- The last city you searched is saved. When you open the app again, it loads by itself.
- A footer that credits Open-Meteo.

How the data moves:

```
you type "Lagos"
   → findCity("Lagos")        → { name: "Lagos", country: "Nigeria", latitude: 6.454, longitude: 3.394 }
   → getWeather(6.454, 3.394) → { temp: 28, feels: 34, code: 51, days: [...] }
   → React draws the card and the 5-day list
```

The files you will have at the end:

```
weather-app/
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx                 the brain: state, loading, errors
    ├── api.js                  talks to Open-Meteo, no React inside
    ├── main.jsx                starts React
    ├── styles.css              all the look
    ├── weatherCodes.js         turns a number into a weather word
    └── components/
        ├── CurrentWeather.jsx  the big card
        ├── Forecast.jsx        the 5-day list
        └── SearchForm.jsx      the input and the button
```

Plus two files you add at the end: `README.md` and `test-api.mjs` (you can delete the test file after Step 8).

---

## Before you start

Open Acode. Open your terminal. Check two things:

```
node -v
```

You should see `v22` or newer. (You saw `v22.23.5` before.)

```
cd ~
ls
```

You should see `my-portfolio` in the list. That shows you are in your home folder.

---

## Session 1 — The empty project runs

### Step 1 — Make the project folder

**DO**

```
cd ~
mkdir weather-app
cd weather-app
```

Now open the `weather-app` folder in Acode (File → Open Folder). Create one file: `package.json`.

**CODE** — `package.json`

```json
{
  "name": "weather-app",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5173",
    "build": "vite build",
    "preview": "vite preview --host 127.0.0.1 --port 5173"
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

**CHECK**

Your terminal prompt shows `weather-app`. Run `ls`. You see `package.json`.

**WHY**

`package.json` is the project's ID card. It holds the project name, the commands, and the list of tools. `"type": "module"` lets you use `import` in every file. The `scripts` are short names for long commands: `npm run dev` runs `vite --host 127.0.0.1 --port 5173`. You saw this problem before: `0.0.0.0` makes Vite crash on Android, so we use `127.0.0.1`.

---

### Step 2 — Install the tools

**DO**

```
npm install react react-dom
npm install -D vite @vitejs/plugin-react
```

Wait. On a phone this can take 1 to 3 minutes. It is normal to see no output for a while.

**CHECK**

Run `ls`. You see `node_modules` and `package-lock.json`. Open `package.json`. You now see version numbers under `dependencies` and `devDependencies` in place of `^`.

**WHY**

- `react` and `react-dom` are the library that draws your page.
- `vite` is the dev server: it serves your page and updates it when you save.
- `@vitejs/plugin-react` lets Vite read `.jsx` files (files with HTML inside JavaScript).
- `-D` means "developer tool": it is needed to build the site, not to run it online.
- `node_modules` holds the downloaded tools. It is never uploaded to GitHub.

If this fails, check your internet and run the two commands again.

---

### Step 3 — index.html

**DO**

Create `index.html` in the `weather-app` folder (not in `src`).

**CODE** — `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Weather — find the weather in any city</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

**CHECK**

`ls` shows `index.html`, `package.json`, `node_modules`, `package-lock.json`.

**WHY**

This is the only real HTML page. React does not replace it. React draws inside the empty `<div id="root"></div>`. The `<script>` line loads your JavaScript. The `viewport` line makes the page fit a phone screen.

---

### Step 4 — vite.config.js and .gitignore

**DO**

Create two files in the `weather-app` folder.

**CODE** — `vite.config.js`

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

**CODE** — `.gitignore`

```
node_modules/
dist/
*.log
.env
.env.*
.DS_Store
```

**CHECK**

Run `ls -a`. You see both files. (The `-a` flag shows files that start with a dot.)

**WHY**

`vite.config.js` tells Vite to use the React plugin. That is all it needs here. `.gitignore` tells git what to leave out: `node_modules` (huge, can be rebuilt with `npm install`) and `dist` (build output, rebuilt with `npm run build`).

---

### Step 5 — First React files, then run it

**DO**

Make the folder `src` inside `weather-app`. Make `src/components` later, in Step 6. Now create three files in `src`.

**CODE** — `src/main.jsx`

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

**CODE** — `src/App.jsx`

```jsx
export default function App() {
  return (
    <div className="app">
      <h1>Weather</h1>
      <p>Type a city. See the weather now and for the next 5 days.</p>
    </div>
  );
}
```

**CODE** — `src/styles.css`

```css
/* Styles come in Step 11. */
```

Now run the dev server, in the terminal, inside `weather-app`:

```
npm run dev
```

Open your phone browser. Go to:

```
http://127.0.0.1:5173
```

**CHECK — CHECKPOINT 1**

The browser shows "Weather" and the line under it.
The terminal shows a line with `Local: http://127.0.0.1:5173/` and stays busy. That is correct: the server keeps running. To stop it, press Ctrl+C in the terminal. (You can leave it running while you work.)

Send me a screenshot.

**WHY**

- `index.html` has `<div id="root">`. `main.jsx` finds that div with `getElementById('root')` and puts React inside it.
- `App` is your main component. A component is just a function that returns HTML-like code. The code is called JSX.
- `className` is how JSX writes the HTML `class` attribute.
- `StrictMode` checks your code for common mistakes while you develop. It runs some code twice on purpose; this helps you find bugs.
- A file that returns JSX must end in `.jsx`.

If the browser says "can't reach this site": check that `npm run dev` is still running, and that the address is `127.0.0.1`, not `localhost`.

---

## Session 2 — The search box on screen

### Step 6 — SearchForm

**DO**

Create the folder `src/components`. Inside it, create `SearchForm.jsx`. Then replace the whole of `src/App.jsx` with the version below. It shows your search on screen for now, so you can see it work without opening a console.

**CODE** — `src/components/SearchForm.jsx`

```jsx
import { useState } from 'react';

export default function SearchForm({ onSearch, loading }) {
  const [text, setText] = useState('');

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    const name = text.trim();
    if (name === '') return;
    onSearch(name);
  }

  return (
    <form className="search" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="city">
        City name
      </label>
      <input
        id="city"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="City name, e.g. Lagos"
        autoComplete="off"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching…' : 'Search'}
      </button>
    </form>
  );
}
```

**CODE** — `src/App.jsx` (temporary version)

```jsx
import { useState } from 'react';
import SearchForm from './components/SearchForm.jsx';

export default function App() {
  const [lastSearch, setLastSearch] = useState('');

  return (
    <div className="app">
      <header className="app__head">
        <h1>Weather</h1>
        <p>Type a city. See the weather now and for the next 5 days.</p>
      </header>

      <SearchForm onSearch={setLastSearch} loading={false} />

      {lastSearch && <p className="state">You searched for: {lastSearch}</p>}
    </div>
  );
}
```

**CHECK — CHECKPOINT 2**

In the browser: type `Lagos` and press Search. A line appears: `You searched for: Lagos`. Type spaces only and press Search: nothing happens. Refresh the browser: the input is empty again.

Send me a screenshot.

**WHY**

- `useState('')` gives the component a memory: `text` starts as an empty string. `setText` changes it. Every time `text` changes, React draws the box again with the new value.
- `value={text}` and `onChange={...}` together make a "controlled input": the state is the only truth for what is in the box.
- `onSubmit` on the form runs `handleSubmit`. `event.preventDefault()` stops the browser from sending the form to a new page. Without it, the page would reload and you would lose everything.
- `text.trim()` removes spaces at the start and end. `if (name === '') return;` stops an empty search.
- `onSearch` is a prop: a function the parent passes in. `SearchForm` does not know or care what the parent does with the name. That is why the same component works with a fake handler now and the real weather loader later.
- `{loading ? 'Searching…' : 'Search'}` picks one of two texts.
- `{lastSearch && ...}` draws the paragraph only when `lastSearch` has text. Empty string is false in JavaScript.
- The `sr-only` label is hidden on screen but read by screen readers. Good habit: every input needs a label.

---

## Session 3 — The look of the weather, with fake data

### Step 7 — weatherCodes, CurrentWeather, Forecast

**DO**

Create three files. Then replace `src/App.jsx` with the temporary version that shows fake Lagos weather.

**CODE** — `src/weatherCodes.js`

```js
// Open-Meteo sends a number for the weather, not a word.
// This list turns the number into a short English label.

const labels = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Heavy drizzle',
  56: 'Freezing drizzle',
  57: 'Freezing drizzle',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Freezing rain',
  71: 'Light snow',
  73: 'Snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Light showers',
  81: 'Showers',
  82: 'Heavy showers',
  85: 'Snow showers',
  86: 'Snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with hail',
};

export function describeWeather(code) {
  // ?? means: use the left side if it is not empty, else use "Unknown".
  return labels[code] ?? 'Unknown';
}
```

**CODE** — `src/components/CurrentWeather.jsx`

```jsx
import { describeWeather } from '../weatherCodes.js';

export default function CurrentWeather({ city, weather }) {
  return (
    <section className="now">
      <p className="now__place">
        {city.name}
        {city.country ? `, ${city.country}` : ''}
      </p>

      <p className="now__temp">{weather.temp}°</p>
      <p className="now__label">{describeWeather(weather.code)}</p>

      <dl className="now__facts">
        <div>
          <dt>Feels like</dt>
          <dd>{weather.feels}°</dd>
        </div>
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{weather.wind} km/h</dd>
        </div>
      </dl>
    </section>
  );
}
```

**CODE** — `src/components/Forecast.jsx`

```jsx
import { describeWeather } from '../weatherCodes.js';

function dayName(dateText) {
  // Add T12:00:00 so the date is read at noon, in the phone's own time.
  // This stops time zones from moving the day forward or back.
  const date = new Date(`${dateText}T12:00:00`);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export default function Forecast({ days }) {
  return (
    <section className="forecast">
      <h2>Next 5 days</h2>
      <ul className="forecast__list">
        {days.map((day) => (
          <li className="day" key={day.date}>
            <span className="day__name">{dayName(day.date)}</span>
            <span className="day__label">{describeWeather(day.code)}</span>
            <span className="day__temp">
              <strong>{day.max}°</strong> / {day.min}°
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
```

**CODE** — `src/App.jsx` (temporary version with fake data)

```jsx
import SearchForm from './components/SearchForm.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import Forecast from './components/Forecast.jsx';

const sampleCity = { name: 'Lagos', country: 'Nigeria' };

const sampleWeather = {
  temp: 28,
  feels: 34,
  humidity: 85,
  wind: 10,
  code: 51,
  days: [
    { date: '2027-01-04', code: 51, max: 31, min: 28 },
    { date: '2027-01-05', code: 53, max: 30, min: 27 },
    { date: '2027-01-06', code: 3, max: 31, min: 26 },
    { date: '2027-01-07', code: 61, max: 30, min: 26 },
    { date: '2027-01-08', code: 2, max: 32, min: 27 },
    { date: '2027-01-09', code: 0, max: 33, min: 28 },
  ],
};

export default function App() {
  return (
    <div className="app">
      <header className="app__head">
        <h1>Weather</h1>
        <p>Type a city. See the weather now and for the next 5 days.</p>
      </header>

      <SearchForm onSearch={() => {}} loading={false} />

      <main className="app__body">
        <CurrentWeather city={sampleCity} weather={sampleWeather} />
        <Forecast days={sampleWeather.days.slice(1)} />
      </main>
    </div>
  );
}
```

**CHECK**

In the browser you see (not pretty yet, styles come later): `Lagos, Nigeria`, `28°`, `Light drizzle`, `Feels like 34° / Humidity 85% / Wind 10 km/h`, then `Next 5 days` with five rows. The rows start with Mon, Tue, Wed, Thu, Fri. Day names depend on the date in your sample data, so the exact names do not matter.

**WHY**

- `CurrentWeather` and `Forecast` are "dumb" components: you give them data with props, they draw it. They do not fetch anything. This makes them easy to test and easy to reuse.
- A component reads its props from the first argument: `{ city, weather }` pulls out two named parts.
- In `Forecast`, `days.map(...)` turns each day object into one `<li>`. React needs a `key` on each item in a list so it can track items when the list changes. Here the date is unique, so it is the key.
- `dayName`: `toLocaleDateString` with `weekday: 'short'` gives Mon, Tue, and so on.
- `weatherCodes.js` is one small list plus one function. When Open-Meteo sends `51`, you show "Light drizzle". Keeping this list in one file means you can add a word in one place.
- `onSearch={() => {}}` is an empty function: the search box is on the page, but it does nothing yet. Next session it gets the real job.

---

---

## Continue

Part 1 ends here. Open [Project 1 guide, part 2](01-weather-app-part-2.md) for Step 8 to Step 14: real data, saved city, styles, README, GitHub and the live link.
