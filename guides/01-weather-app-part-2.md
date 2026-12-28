# Project 1 guide, part 2 — real weather, design and launch

This is the second half of the Weather app guide.
Do part 1 first: [Project 1 guide, part 1](01-weather-app.md).
It covers the setup, the search box and the weather components with fake data.

---

## Session 4 — Real weather

### Step 8 — api.js, tested without React

**DO**

Create `src/api.js` and `test-api.mjs` in the `weather-app` folder.

**CODE** — `src/api.js`

```js
// Talk to Open-Meteo. This file knows nothing about React.
// It only has functions that fetch data and return plain objects.

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

// Turn a city name into a place with latitude and longitude.
// Returns null when the city does not exist.
export async function findCity(name) {
  const url = `${GEO_URL}?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('The weather service is not answering. Try again in a moment.');
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    return null;
  }

  const place = data.results[0];

  return {
    name: place.name,
    country: place.country,
    latitude: place.latitude,
    longitude: place.longitude,
  };
}

// Ask for the weather at one latitude and longitude.
// Returns a small object with only the parts we show on the page.
export async function getWeather(latitude, longitude) {
  const url =
    `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min' +
    '&timezone=auto&forecast_days=6';

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('The weather service is not answering. Try again in a moment.');
  }

  const data = await response.json();

  // The API gives the 6 days as separate lists. Put them back together,
  // one object per day. Index 0 is today; index 1 to 5 are the next days.
  const days = data.daily.time.map((date, index) => ({
    date,
    code: data.daily.weather_code[index],
    max: Math.round(data.daily.temperature_2m_max[index]),
    min: Math.round(data.daily.temperature_2m_min[index]),
  }));

  return {
    temp: Math.round(data.current.temperature_2m),
    feels: Math.round(data.current.apparent_temperature),
    humidity: data.current.relative_humidity_2m,
    wind: Math.round(data.current.wind_speed_10m),
    code: data.current.weather_code,
    days,
  };
}
```

**CODE** — `test-api.mjs` (in the `weather-app` folder, next to `package.json`)

```js
import { findCity, getWeather } from './src/api.js';

const lagos = await findCity('Lagos');
console.log('findCity Lagos ->', lagos);

console.log('findCity fake ->', await findCity('zzzznotacity'));

const weather = await getWeather(lagos.latitude, lagos.longitude);
console.log('weather ->', JSON.stringify(weather));
```

**DO (run the test)**

```
node test-api.mjs
```

**CHECK**

You see output like this (numbers will differ, because the weather changes):

```
findCity Lagos -> { name: 'Lagos', country: 'Nigeria', latitude: 6.45407, longitude: 3.39467 }
findCity fake -> null
weather -> {"temp":28,"feels":34,"humidity":85,"wind":10,"code":51,"days":[{"date":"...","code":51,"max":31,"min":28}, ...]}
```

This proves the data part works, before any React is involved. When the test passes, you may delete `test-api.mjs`. Do not delete it before it passes.

**WHY**

- `fetch(url)` asks a server for data. It returns a promise: a box that will hold the answer later.
- `await` waits for that answer. You can only use `await` inside an `async` function.
- `response.ok` is true when the server answered normally. If it is false, we `throw new Error(...)`. The error jumps to the `catch` in `App.jsx` later.
- `response.json()` turns the answer text into JavaScript objects.
- Geocoding is the step from "Lagos" to latitude and longitude. The weather API needs numbers, not names.
- `encodeURIComponent(name)` makes a city name safe for a URL. A space becomes `%20`, so "Port Harcourt" does not break the link.
- The forecast API sends six separate lists (dates, codes, max, min). `data.daily.time.map((date, index) => ...)` walks the dates and picks the same index from the other lists to build one object per day.
- `Math.round(...)` turns `28.3` into `28`. Cleaner to read.
- Notice what this file does NOT do: it does not touch the screen. Keeping network code away from screen code is a habit that pays off in every project.

Two more things about the data:

- `findCity` returns `null` for a city it does not know. It does not throw. "Not found" is normal, not a crash.
- The API needs no account and no key. That is why we chose Open-Meteo.

---

### Step 9 — Connect the real data in App.jsx

**DO**

Replace the whole `src/App.jsx` with the version below.

**CODE** — `src/App.jsx`

```jsx
import { useState } from 'react';
import { findCity, getWeather } from './api.js';
import SearchForm from './components/SearchForm.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import Forecast from './components/Forecast.jsx';

export default function App() {
  const [city, setCity] = useState(null); // the place: { name, country, ... }
  const [weather, setWeather] = useState(null); // the weather data
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadWeather(cityName) {
    setLoading(true);
    setError('');

    try {
      const place = await findCity(cityName);

      if (!place) {
        setWeather(null);
        setCity(null);
        setError(`I could not find "${cityName}". Check the spelling and try again.`);
        return;
      }

      const data = await getWeather(place.latitude, place.longitude);

      setCity(place);
      setWeather(data);
    } catch (err) {
      setWeather(null);
      setCity(null);
      setError(err.message || 'Something went wrong. Check your internet and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="app__head">
        <h1>Weather</h1>
        <p>Type a city. See the weather now and for the next 5 days.</p>
      </header>

      <SearchForm onSearch={loadWeather} loading={loading} />

      <main className="app__body">
        {loading && <p className="state">Loading weather…</p>}

        {!loading && error && (
          <p className="state state--error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && !weather && (
          <p className="state">Search for a city to start.</p>
        )}

        {!loading && !error && weather && (
          <>
            <CurrentWeather city={city} weather={weather} />
            <Forecast days={weather.days.slice(1)} />
          </>
        )}
      </main>

      <footer className="app__foot">
        Weather data by{' '}
        <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
          Open-Meteo
        </a>
      </footer>
    </div>
  );
}
```

**CHECK — CHECKPOINT 3**

Test five things in this order:

1. Open the app. You see "Search for a city to start."
2. Search `Lagos`. First "Loading weather…" shows for a moment. Then the real weather card and the next 5 days.
3. Search `zzzznotacity`. You see: `I could not find "zzzznotacity". Check the spelling and try again.`
4. Search `Abuja`, then `London`, then `Port Harcourt`. Each one works.
5. Turn off mobile data and Wi-Fi. Search `Lagos`. You see the error: "The weather service is not answering…" or "Something went wrong…". Turn the network back on, search again. It works.

Send me a screenshot of result 2 and result 3.

**WHY**

- Four states. A good screen handles all four:
  - `loading` — the answer is on the way.
  - `error` — something failed, and the user sees a sentence, not a blank page.
  - empty (`!weather`) — nothing searched yet.
  - data (`weather`) — show the result.
- `loadWeather` is `async`. Steps run one after the other: loading on → find the city → get the weather → save to state → loading off.
- `setLoading(true)` at the start and `finally { setLoading(false) }` at the end. `finally` runs in all cases: success, city not found, or network error. So the loading message can never get stuck.
- `setError('')` at the start clears the old error. `setWeather(null)` on failure removes the old city's result, so you never see Lagos weather next to an Abuja error.
- `err.message || '...'` shows the error text from `api.js` when it exists, and a general sentence when it does not. (For example, when the internet is off, the browser's own error text is hard to read.)
- `role="alert"` tells screen readers to read the error out loud at once.
- `<>...</>` is a fragment: it groups two components without adding an extra `div`.
- `days.slice(1)` drops today. Today is already in the big card. You get the next 5 days.
- This step shows the difference between state and props: `App` owns the data (state) and passes it down (props). `CurrentWeather` never fetches. Only `App` fetches.

---

## Session 5 — Remember the last city

### Step 10 — localStorage

**DO**

You only add three small parts to `src/App.jsx`. The full file is below so you can compare.

**CODE** — `src/App.jsx` (final version for this project)

```jsx
import { useEffect, useState } from 'react';
import { findCity, getWeather } from './api.js';
import SearchForm from './components/SearchForm.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import Forecast from './components/Forecast.jsx';

const STORAGE_KEY = 'weather-app:last-city';

export default function App() {
  const [city, setCity] = useState(null); // the place: { name, country, ... }
  const [weather, setWeather] = useState(null); // the weather data
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadWeather(cityName) {
    setLoading(true);
    setError('');

    try {
      const place = await findCity(cityName);

      if (!place) {
        setWeather(null);
        setCity(null);
        setError(`I could not find "${cityName}". Check the spelling and try again.`);
        return;
      }

      const data = await getWeather(place.latitude, place.longitude);

      setCity(place);
      setWeather(data);
      localStorage.setItem(STORAGE_KEY, place.name);
    } catch (err) {
      setWeather(null);
      setCity(null);
      setError(err.message || 'Something went wrong. Check your internet and try again.');
    } finally {
      setLoading(false);
    }
  }

  // When the page opens, load the last city the user searched.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      loadWeather(saved);
    }
  }, []);

  return (
    <div className="app">
      <header className="app__head">
        <h1>Weather</h1>
        <p>Type a city. See the weather now and for the next 5 days.</p>
      </header>

      <SearchForm onSearch={loadWeather} loading={loading} />

      <main className="app__body">
        {loading && <p className="state">Loading weather…</p>}

        {!loading && error && (
          <p className="state state--error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && !weather && (
          <p className="state">Search for a city to start.</p>
        )}

        {!loading && !error && weather && (
          <>
            <CurrentWeather city={city} weather={weather} />
            <Forecast days={weather.days.slice(1)} />
          </>
        )}
      </main>

      <footer className="app__foot">
        Weather data by{' '}
        <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
          Open-Meteo
        </a>
      </footer>
    </div>
  );
}
```

**CHECK**

1. Search `Abuja`. Reload the browser. The app loads Abuja by itself.
2. Search `London`. Reload. London loads.
3. Search `zzzznotacity` (this fails, so it is not saved). Reload. London still loads.

**WHY**

- `localStorage` is a small storage box inside the browser. It keeps text after you close the tab. It only lives on this one device and this one browser. It is not a database.
- `localStorage.setItem(key, value)` saves. `localStorage.getItem(key)` reads. It returns `null` when nothing is saved.
- We save the city name, not the weather. Weather changes every minute. A name is enough to fetch fresh weather next time.
- `useEffect` runs code after React draws the page. The `[]` at the end means: run once, when the page first opens. Without `[]`, it would run after every change and refetch forever.
- Inside `useEffect`, `loadWeather(saved)` fetches and calls `setCity` and `setWeather`. React draws again with the new data.

---

## Session 6 — The design

### Step 11 — styles.css

**DO**

Replace the whole `src/styles.css` with this. Save. Look at the browser. You may need to refresh.

**CODE** — `src/styles.css`

```css
/* Mobile first: these styles are for the phone. One column, easy to read. */

:root {
  --bg: #f3f5f1;
  --card: #ffffff;
  --ink: #15181d;
  --muted: #5c6470;
  --line: #e1e5de;
  --accent: #1f6feb;
  --accent-ink: #ffffff;
  --error-bg: #fdeceb;
  --error-ink: #a3221b;

  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.5;
}

.app {
  width: min(100% - 2rem, 460px);
  margin: 0 auto;
  padding: 1.5rem 0 2.5rem;
}

.app__head h1 {
  margin: 0;
  font-size: 2rem;
  letter-spacing: -0.02em;
}

.app__head p {
  margin: 0.25rem 0 1.25rem;
  color: var(--muted);
}

/* Search form */
.search {
  display: flex;
  gap: 0.5rem;
}

.search input {
  flex: 1;
  min-width: 0;
  padding: 0.8rem 0.9rem;
  font: inherit;
  color: inherit;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 0.75rem;
}

.search input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.search button {
  padding: 0.8rem 1.1rem;
  font: inherit;
  font-weight: 600;
  color: var(--accent-ink);
  background: var(--accent);
  border: 0;
  border-radius: 0.75rem;
  cursor: pointer;
}

.search button:disabled {
  opacity: 0.6;
  cursor: wait;
}

/* Messages: loading, error, empty */
.state {
  margin: 1.5rem 0 0;
  padding: 1rem;
  text-align: center;
  color: var(--muted);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 0.9rem;
}

.state--error {
  color: var(--error-ink);
  background: var(--error-bg);
  border-color: #f3c9c6;
}

/* Current weather card */
.now {
  margin-top: 1.25rem;
  padding: 1.25rem;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 1rem;
}

.now__place {
  margin: 0;
  font-weight: 600;
  color: var(--muted);
}

.now__temp {
  margin: 0.25rem 0 0;
  font-size: 4.5rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
}

.now__label {
  margin: 0.25rem 0 1rem;
  font-size: 1.1rem;
}

.now__facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  margin: 0;
  padding-top: 0.9rem;
  border-top: 1px solid var(--line);
}

.now__facts dt {
  font-size: 0.8rem;
  color: var(--muted);
}

.now__facts dd {
  margin: 0;
  font-weight: 600;
}

/* 5-day list */
.forecast {
  margin-top: 1.25rem;
}

.forecast h2 {
  margin: 0 0 0.6rem;
  font-size: 1.05rem;
}

.forecast__list {
  margin: 0;
  padding: 0;
  list-style: none;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 1rem;
  overflow: hidden;
}

.day {
  display: grid;
  grid-template-columns: 3.2rem 1fr auto;
  gap: 0.5rem;
  align-items: center;
  padding: 0.8rem 1rem;
}

.day + .day {
  border-top: 1px solid var(--line);
}

.day__name {
  font-weight: 600;
}

.day__label {
  color: var(--muted);
  font-size: 0.9rem;
}

.day__temp {
  white-space: nowrap;
  color: var(--muted);
}

.day__temp strong {
  color: var(--ink);
}

.app__foot {
  margin-top: 1.75rem;
  text-align: center;
  font-size: 0.85rem;
  color: var(--muted);
}

.app__foot a {
  color: var(--accent);
}

/* Hidden text: read by screen readers, not shown on screen */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Bigger screens: a little more room */
@media (min-width: 640px) {
  .app {
    padding-top: 2.5rem;
  }
}
```

**CHECK — CHECKPOINT 4**

Look at your phone screen and compare with this list:

- [ ] The page has a soft off-white background. The cards are white with a thin border and rounded corners.
- [ ] The search box and the blue Search button sit on one row with a small gap.
- [ ] After searching Lagos: a small grey "Lagos, Nigeria" line, a very big `28°`, then "Light drizzle", then three facts in one row: Feels like, Humidity, Wind.
- [ ] "Next 5 days" has five rows. Each row: day on the left, condition in the middle, `31° / 27°` on the right.
- [ ] Nothing scrolls sideways. Nothing overlaps.
- [ ] The button says "Searching…" and looks lighter while loading.
- [ ] The error message has a light red background and dark red text.

Send me a screenshot of the full page with Lagos weather, and a screenshot of the error.

**WHY**

- The `:root` block holds colour names: `--bg` is the page background, `--ink` is the text colour, `--accent` is the blue. Change one line, and it changes everywhere. These are CSS variables.
- Class names match the JSX: `className="now__temp"` in JSX matches `.now__temp` in CSS. The `__` is only a habit for "part of". It has no special meaning to the browser.
- `.app { width: min(100% - 2rem, 460px); margin: 0 auto; }` means: at most 460px wide, leave 1rem free on each side, and sit in the middle. On a phone it fills the screen minus a small margin. On a laptop it stays a narrow column.
- `.search { display: flex; gap: 0.5rem; }` puts the input and the button side by side. `flex: 1` on the input makes it take the free space.
- `.now__facts { display: grid; grid-template-columns: repeat(3, 1fr); }` makes three equal columns for the facts.
- `.day { display: grid; grid-template-columns: 3.2rem 1fr auto; }` makes three columns for the forecast rows: fixed day column, flexible middle, narrow right.
- `.day + .day` means "a `.day` that comes right after another `.day`": it draws the thin line between rows, but not above the first row.
- `box-sizing: border-box` makes padding count inside the width. Without it, inputs with padding get wider than you expect and break the layout.
- The `sr-only` block hides the label from sight but keeps it for screen readers.

---

## Session 7 — Make it yours (do not skip)

### Step 12 — Your turn

A project is not yours until you change something yourself. Pick **two** of these and do them alone. Use the existing code as a model. Do not ask me for the code. Ask me for the idea if you are stuck.

1. **Quick cities.** Under the search form, when there is no weather on screen, add three small buttons: Lagos, Abuja, London. Clicking one runs a search. (Hints: a new small component, a list with `.map`, and `onClick={() => onSearch('Lagos')}`.)
2. **Updated at.** The API sends `data.current.time` like `"2026-12-28T21:45"`. Add it to the object from `getWeather`, then show `Updated at 21:45` under the condition in the big card. (Hint: `time.slice(11, 16)` cuts out the hours and minutes.)
3. **Your colours.** Change `--accent`, `--bg`, or the card radius. Make it look like you, not like this guide.
4. **Fahrenheit switch.** Add a small button that switches between °C and °F. (Hint: new state in `App`, passed down as a prop. °F = °C × 9 / 5 + 32. Do this one last; it is the hardest.)

When one works, make a note of what you changed and why. That note goes in your README.

---

## Session 8 — README, GitHub, live site

### Step 13 — README.md

**DO**

Create `README.md` in the `weather-app` folder. Fill every `[...]` with your own words. Take one screenshot of the app on your phone with Lagos weather, save it as `screenshot.png` in the folder, and show it at the top.

**CODE** — `README.md` (template)

```markdown
# Weather App

Search any city and see the weather now and for the next 5 days.

![Screenshot of the Weather App](./screenshot.png)

**Live site:** [https://weather-app-two.vercel.app](https://weather-app-two.vercel.app)

## What it does

- Type a city name and press Search.
- Shows the current temperature, condition, feels-like temperature, humidity and wind.
- Shows the next 5 days: day, condition, high and low.
- Remembers the last city you searched.
- Shows a clear message when the city is not found or the network is down.

## Built with

- React 19 and Vite 7
- Plain CSS (no framework)
- [Open-Meteo](https://open-meteo.com/) for city search and weather data (free, no API key)

## How to run it

    npm install
    npm run dev

Then open http://127.0.0.1:5173

## How it works

- `src/api.js` — the only file that talks to Open-Meteo.
- `src/App.jsx` — holds the state: loading, error, city, weather.
- `src/components/SearchForm.jsx` — the input and the button.
- `src/components/CurrentWeather.jsx` — the big card.
- `src/components/Forecast.jsx` — the 5-day list.
- `src/weatherCodes.js` — turns the API's weather number into words.

## What I found hard

[Write 2–3 real sentences. For example: the API sends the days as separate lists, and I had to join them.]

## What I changed myself

[Write the two things from Step 12 and why.]

## What I would add next

[Write 1–2 ideas.]
```

**WHY**

The README is the first thing a reviewer sees. A repo without a README looks unfinished, even when the code is good. The screenshot and the live link do the talking. The "What I found hard" part is where you show how you think.

---

### Step 14 — GitHub and a live link

**DO — part A: git, on the phone**

Inside `weather-app`, run these commands one at a time:

```
git init -b main
git config user.name "Your Name"
git config user.email "you@example.com"
git add .
git commit -m "Initial commit: weather app with search, current weather and 5-day forecast"
```

Use the email you use on GitHub.

**DO — part B: make the repo**

On github.com: New repository. Name: `weather-app`. Public. Do **not** tick "Add a README". Click Create.

Now connect and push:

```
git remote add origin https://github.com/softthedev/weather-app.git
git push -u origin main
```

When git asks for a password: GitHub does not accept your account password here. You need a token. Go to github.com → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token → tick `repo` → copy it and keep it safe. Use the token as the password.

**STOP HERE and tell me before you do part B or C for the first time.** We will do it together. Do not paste your token into this chat, and never put it in a file.

**DO — part C: deploy, on Vercel**

1. Go to vercel.com. Sign up with GitHub.
2. Add New → Project → Import the `weather-app` repository.
3. Vercel already knows it is Vite. Do not change the settings. Click Deploy.
4. After about a minute you get a link like `https://weather-app-xxxx.vercel.app`. Open it on your phone and test it there, not only on your computer.
5. Put the real link in your README, commit, and push again:

```
git add README.md
git commit -m "Add live link to README"
git push
```

**CHECK**

- The repo opens on GitHub and shows your code, your README and your screenshot.
- The live link opens on a phone that is not on your network, and the app works there.

---

## Finish checklist

Do not mark the project done until every box is true. Copy this into your notes or tick it in your head.

- [ ] The app works on a phone screen.
- [ ] It has a live link anyone can open.
- [ ] It shows loading, errors and the empty state.
- [ ] A stranger can use it with no explanation.
- [ ] The README is complete and has a screenshot.
- [ ] The last city is saved and restored after reload.
- [ ] I did two "Your turn" changes.
- [ ] I can explain every file and why it exists.

Explain it back to me in your own words, in 5 lines or less:

1. What happens, step by step, when you type "Lagos" and press Search?
2. Why is the fetching code in `api.js` and not inside `SearchForm.jsx`?
3. What are the four states of the screen?
4. What does `useEffect(..., [])` do here, and why is `[]` empty?
5. What would you change if you wanted to show 7 days instead of 5? (Hint: look at `forecast_days` in `api.js` and `slice(1)` in `App.jsx`.)

Send me your answers. If you can answer these, the project is done and you are ready for Project 2, Job Trace.

---

## When you get stuck

Read the error. It is not noise. Check these in order:

| What you see | What it usually means | What to do |
|---|---|---|
| `Missing script: "dev"` | Your terminal is not in `weather-app` | `cd ~/weather-app`, then run it again |
| `Failed to resolve import "./components/SearchForm.jsx"` | The path is wrong, or the file is not in `src/components`, or its name is spelled differently (capital letters matter) | Compare the file name and the import line letter by letter |
| `Unexpected token` or `The above error occurred` | A typo: a missing `)` `}` `,` or quote | Read the line number in the error, look one line above it too |
| `Cannot read properties of null` | You used `weather.something` or `city.something` when it is still `null` | Check that the code is inside the `weather &&` part of the JSX |
| `Objects are not valid as a React child` | You wrote `{city}` when `city` is an object | Show a part, like `{city.name}` |
| Nothing changes in the browser | The file is not saved, or the dev server stopped | Save in Acode, check the terminal, refresh the browser |
| The page is blank and the terminal shows a red error | A crash in your code | Read the first red line. Fix it, save, refresh |
| Port 5173 is already in use | Another Vite server is still running | Close the old terminal tab, or stop it with Ctrl+C |

If none of these help, send me:

1. A screenshot of the browser or the terminal.
2. The error text, copied, not retyped.
3. The name of the step you are on.

I will not give you the whole file. I will show you the line to look at and ask you a question.

---

## After this project

- Update your portfolio: replace one sample project in `src/portfolio.js` with this real one. Use the live link and a real screenshot.
- Pin `weather-app` on your GitHub profile.
- Write a short post on LinkedIn or X: what you built, one thing that was hard, the live link. Ask for feedback.
- Then open the Project 2 guide (Job Trace, MERN) when I write it. Ask me for it when this checklist is done.
