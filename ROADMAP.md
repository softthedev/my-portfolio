# My 5-project roadmap

This is my plan to turn my GitHub and portfolio into proof that I can build.
Five projects. Not fifteen. One at a time, in this order.

**The rule:** a project is not finished until it has a live link, a README, and I can explain every file in it.

---

## Before project 1: fix the portfolio (3–4 days)

My portfolio is one landing page with placeholder text. That is not enough by itself, but it must be clean before anyone sees it.

- [ ] Replace "Your Name", "YN", `hello@example.com`, `2348000000000` in `js/data.js` with my real details. Also change the TODO texts in `index.html` (hero numbers, services, projects, prices, FAQ).
- [ ] Replace the 6 sample projects with real work. Until I have 4 real ones, show fewer, not fake ones.
- [ ] Replace the gradient previews with real screenshots of my projects (add an image with CSS or inside the card in `index.html`).
- [ ] Put a live link to my portfolio on my GitHub profile and LinkedIn.
- [ ] Delete or fix any claim I cannot prove (for example "30+ projects" or "4 years").

Done when: a stranger can open the live site, see real work, and contact me.

---

## Project 1 — Weather app (frontend only)

**What it does:** I type a city. The app shows the weather now and for the next 5 days. It remembers the last city I searched.

**Why this one first:** it is small, it uses a real API, and it teaches the frontend basics every job interviews on: fetching data, loading, errors, forms, saving to the browser.

**Stack:** React + Vite, plain CSS, fetch, `localStorage`. Weather data from Open-Meteo (free, no key, no sign-up).

**Must have:**
- Search box. Type "Lagos" and press Enter.
- Loading message while the data comes.
- Error message when the city is not found or the network is down. Never a blank screen.
- Current weather: temperature, condition, wind, humidity.
- 5-day forecast row.
- Saves the last city in `localStorage`, and loads it on next visit.
- Works on a 360px wide phone screen.

**Nice to have (only if time is left):** city suggestions while typing, a Celsius/Fahrenheit switch, weather icons.

**Leave out:** login, backend, maps, 10 features nobody asked for.

**Time:** 1–2 weeks, about 2 hours a day.

**Step-by-step guide:**
- [Part 1 — setup, search box, weather components](guides/01-weather-app.md) (Steps 1–7)
- [Part 2 — real data, saved city, styles, README, live link](guides/01-weather-app-part-2.md) (Steps 8–14)

**What it proves to an employer:** I can call an API, wait for it, show errors, and handle user input.

**README must show:** one screenshot, live link, what it does, what API I used, how to run it, what I learned.

**Upgrade later (optional):** add a small Node backend that caches the weather so the API key is hidden.

---

## Project 2 — Job Trace (MERN app, my flagship)

**What it does:** A tracker for my own job hunt. I add every job I apply to: company, role, link, date, status (applied, interview, rejected, offer). I can see the list, filter it, edit it, and delete it. Each user sees only their own data.

**Why this one is the most important:** it is the only project that shows the full stack. Almost every junior interview asks about login, routes, and databases. This project answers all three. And I will use it myself every day, so I will notice bugs fast.

**Stack:** React + Vite (frontend), Node.js + Express (backend), MongoDB Atlas (database, free tier), JWT for login, bcrypt for passwords.

**Must have:**
- Sign up, log in, log out. Passwords are hashed, never stored as plain text.
- Add an application. Server checks the input (company and role are required, status must be one of the four).
- List my applications. Filter by status. Sort by date.
- Edit an application (change status, notes).
- Delete an application, with a confirm step.
- Loading, error and empty states. ("No applications yet. Add your first one.")
- Protected routes: not logged in, no access to the list.
- Deployed: frontend on Vercel or Netlify, backend on Render, database on Atlas.

**Nice to have:** search by company, a simple count per status ("Applied: 12, Interviews: 2"), export to CSV.

**Leave out:** email sending, file uploads, admin panel, chat, payments.

**Time:** 3–4 weeks.

**What it proves:** I can build and deploy a real app with users, auth, a database and an API.

**README must show:** 2–3 screenshots, live link, **demo login** (a test account: email and password) so reviewers can open it without signing up, the API routes, the folder structure, how to run it, what was hard and how I solved it.

**Warning:** do not copy a YouTube MERN tutorial. Use docs and small examples for each piece, but write the code and the structure myself. If I get stuck, ask for the concept, not the full file.

---

## Project 3 — Trello-lite (a clone of one real tool)

**What it does:** A simple kanban board. Boards, columns ("To do", "Doing", "Done"), cards that move between columns. My changes are saved to the database and stay after refresh.

**Why:** it shows UI thinking, complex state, and data that changes on the page without a reload. Recruiters know Trello, so the result is easy to understand in 5 seconds.

**Stack:** React + Vite, Node + Express, MongoDB. Reuse the login and API patterns from Job Trace. Do not rebuild auth from zero — copy my own code and improve it.

**Must have:**
- Boards with columns and cards (title, note, optional due date).
- Add, edit, delete cards. Add and rename columns.
- Move a card: first with buttons ("← Move left", "Move right →"). Drag and drop only if I have time.
- Order of cards is saved and restored.
- A second user cannot see my boards.
- Loading, error and empty states. Responsive on a phone.

**Leave out:** teams, comments, attachments, notifications, real-time sync between browsers.

**Time:** 2–3 weeks.

**What it proves:** I can handle changing data, a database that remembers it, and a UI people already understand.

**README must show:** screenshots or a short GIF, live link, demo login, data model (what a board, column and card look like), what I would add next.

---

## Project 4 — One real open-source fix

**What it does:** I fix a real bug or add a small feature in a project I do not own, and the maintainer merges it. One merged fix is enough. Docs-only fixes do not count much.

**Why:** this is the proof that separates me from people who only build their own tutorials. It shows I can read code I did not write, follow someone else's rules, and take feedback on a review.

**How:**
1. Pick 2–3 libraries I already use (for example a small React UI library, a Vite plugin, a date library).
2. Read their `CONTRIBUTING.md` and look at issues labeled `good first issue` or `bug`.
3. Reproduce the bug on my machine first. Say so in the issue.
4. Fix it small. Add a test if the project uses tests.
5. Open the pull request. Describe what was wrong and how I fixed it. Be polite. Accept review changes.

**Time:** 1–2 weeks of trying. It can take longer to find a good issue. Ask someone to review my first PR.

**What it proves:** I can work in a real team's codebase.

**On GitHub:** pin the merged PR link on my profile, and mention it in my CV and LinkedIn.

---

## Project 5 — One real client project

**What it does:** I build something real for a real person: a local shop, a café, a tailor, a church, a school, a friend's business. It can be a small site or a small tool. It replaces the fake projects on my portfolio.

**Why:** real users give real feedback and real edge cases. And a testimonial from a named person is worth more than any certificate.

**Suggested shape (pick what the client needs):**
- A menu, catalogue or service page, with a WhatsApp order or booking button.
- A booking form that saves requests to a Google Sheet or a small database.
- A simple admin page where the owner can update prices or posts without touching code.

**Rules:**
- Agree in writing: what is included, what is not, the date, the price (free or small is fine for the first one, but get permission to show it).
- Use their real text, logo and photos. Get the owner's approval before publishing.
- Ask for a short testimonial and permission to put it on my portfolio.

**Time:** 2–3 weeks.

**What it proves:** I can deliver to a real user, not just to myself.

---

## The order and the timeline

At about 2 hours a day, 5–6 days a week:

| Weeks | Work |
|---|---|
| 1 (first 3–4 days) | Fix the portfolio: real content, real screenshots, live link |
| 1–3 | Project 1: Weather app |
| 4–7 | Project 2: Job Trace (MERN) |
| 8–10 | Project 3: Trello-lite |
| 11–12 | Project 4: open-source fix |
| 13–15 | Project 5: real client project |
| From week 6 | Apply for jobs and freelance work every week. Do not wait for the end. |

If I want frontend only at first, I can swap projects 2 and 3 (do Trello-lite with a mock login, then add the backend). But do the MERN one within the first 8 weeks.

## GitHub rules (for every project)

- One repository per project. Clear name: `weather-app`, `job-trace`, `trello-lite`.
- Commit in small steps as I build. Real work, not green squares.
- Pin the 6 best repos on my GitHub profile (4 projects + portfolio + open-source).
- Every repo README has the same top part: name, one-line description, screenshot, live link, demo login if any.
- A `.gitignore` in every repo. Never commit `.env`, keys, passwords, or `node_modules`.
- Write a short "How I built it" note on LinkedIn or X when a project is done. Link it. Ask for feedback.

## The definition of "done"

A project is done only when all of these are true:

- [ ] It works on a phone screen.
- [ ] It has a live link anyone can open.
- [ ] It handles loading, errors, and the empty state.
- [ ] A stranger can use it without me explaining it.
- [ ] The README is complete.
- [ ] I can explain every file and every choice in it, out loud.
- [ ] I rebuilt one hard part from scratch without notes.

If I cannot do the last one, the project is not done. It is a tutorial.

## What I will NOT do

- Start a sixth project before the first five are done.
- Add features that are not on the "must have" list.
- Watch a full build tutorial and copy it.
- Learn a new tool or framework in the middle of a project.
- Wait to feel "ready" before applying.
