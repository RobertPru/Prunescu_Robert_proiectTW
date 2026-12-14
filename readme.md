# ELearn - Assignment Tracker

An e-learning platform module that helps students manage and track their university assignments and tasks.

## Data model
| Field      | Type         | Notes                                      |
| ---------- | ------------ | ------------------------------------------ |
| title      | text         | required, max 100 chars                    |
| submitted  | boolean      | toggled from the list, default false       |
| difficulty | fixed values | Low, Medium, High                          |
| subject    | relation     | WebTech, Databases, Math                   |
| user       | relation     | the owner of the item (from week 11)       |

Sample data used across all stages:
1. "Stage 1 Mockup", not submitted, Medium
2. "SQL Queries lab", submitted, High
3. "Math Homework 3", not submitted, Low

## How to run
Open `index.html` in a browser. No build step, no server.

## AI usage
| Tool       | Used for                                                   |
| ---------- | ---------------------------------------------------------- |
| Gemini     | brainstorming the data model, generating README for stage 1|
Details per stage: see the `ai-log/` folder.

## Stage 4: Components built from data
The raw JSON list is replaced with React components (`TemaCard` and `TemeList`). Data is passed via props. Empty state handles zero items gracefully.

## Stage 4: Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S4-R1 | item component and list component created | [frontend/src/components/]([https://github.com/RobertPru/Prunescu_Robert_proiectTW/tree/main/frontend/src/components]) | read code |
| S4-R2 | data passed via props, key attribute used | [frontend/src/components/TemeList.jsx]([https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/components/TemeList.jsx]) | read code |
| S4-R3 | empty list shows message | [frontend/src/components/TemeList.jsx]([https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/components/TemeList.jsx]) | clear data array |
| S4-R4 | finished item styled differently | [frontend/src/components/TemaCard.jsx]([https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/components/TemaCard.jsx]) | look at card |
| S4-R5 | console free of warnings/errors | Console F12 | open F12 |
| S4-R6 | README Stage 4 section + AI log | [README.md]([https://github.com/RobertPru/Prunescu_Robert_proiectTW/tree/main/frontend/ai-log])
## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode.

## Stage 5: Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S5-R1 | list kept in useState, in App | [frontend/src/App.jsx#L..](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/App.jsx) | read |
| S5-R2 | toggling changes state and card look | [frontend/src/components/TemaCard.jsx#L..](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/components/TemaCard.jsx) | click a checkbox |
| S5-R5 | immutable updates (no push, splice, assignment) | [frontend/src/App.jsx#L..](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/App.jsx) | read |
| S5-R6 | light/dark toggle: state + data-theme on html |  [frontend/src/App.css#L..](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/App.css) | click the button, both system themes |
## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load and shows a loading state and an error state.
- terminal 1, `npm run api` -> http://localhost:3001
- terminal 2, `npm run dev` -> http://localhost:5173

## Stage 10: MariaDB and full CRUD
MariaDB runs in Docker. Data lives in three tables (`users`, `categorii`, `teme`), with foreign keys,
parameterized queries and a JOIN that brings the category name with every assignment. Editing is done on the detail page.

    cp .env.example .env
    docker compose up -d
    cd backend
    cp .env.example .env
    npm install
    npm run dev

Reset the database to the sample data: `docker compose down -v`, then `docker compose up -d`.

## Stage 10: Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S10-R1 | three tables with primary and foreign keys | [database/schema.sql#L18-L45](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/database/schema.sql#L18-L45) | read |
| S10-R2 | data survives server and container restart | [docker-compose.yml (volume)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/docker-compose.yml#L17-L21) | restart, refresh |
| S10-R3 | list shows the category name via JOIN | [routes/teme.js#L11-L16 (SELECT_TEMA)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/routes/teme.js#L11-L16) | open the list |
| S10-R4 | add, edit, toggle, delete from the UI | [TemaDetaliuPage.jsx#L82-L144](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/pages/TemaDetaliuPage.jsx#L82-L144) | try each |
| S10-R5 | no SQL built from client values | [routes/teme.js (all queries use ?)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/routes/teme.js) | search for `${` in queries |
| S10-R6 | .env not on GitHub, app user is not root | [.gitignore](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/.gitignore), [backend/.env.example](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/.env.example) | repo file list |
| S10-R7 | compose up starts the DB, down -v resets it | [docker-compose.yml](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/docker-compose.yml) | run both |
| S10-R8 | README Stage 10 section + AI log | [readme.md](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/readme.md), [ai-log/etapa-10.md](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/ai-log/etapa-10.md) | read |
| S10-R9 | commit "Stage 10" pushed | [commit history](https://github.com/RobertPru/Prunescu_Robert_proiectTW/commits/main) | commit history |

## Stage 11: authentication
Register and login with hashed passwords (bcrypt) and JWT. Every assignment belongs to a
user, and the user id always comes from the token, never from the request body.
Demo accounts: ana@elearn.local and bogdan@elearn.local, password parola123.
`backend/.env` needs `JWT_SECRET` (at least 32 characters) and `JWT_EXPIRES_IN`.

## Stage 12: Docker Compose
The whole app runs with one command: nginx serves the built frontend,
Node runs the API, MariaDB keeps the data.

    cp .env.example .env
    docker compose up --build

App: http://localhost:8080 · API: http://localhost:3001

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3 – Stage 8: React frontend
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: final presentation

## Stage 11: Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S11-R1 | register creates an account; password stored only as a bcrypt hash | [routes/auth.js#L27-L54](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/routes/auth.js#L27-L54) | `SELECT parola_hash FROM users` |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js#L57-L74](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/routes/auth.js#L57-L74) | wrong password, unknown email |
| S11-R3 | protected route returns 401 without token | [app.js#L20](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/app.js#L20), [middleware/auth.js](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/middleware/auth.js) | curl without header |
| S11-R4 | two users see different lists | [routes/teme.js (req.user.id)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/routes/teme.js) | log in as Ana, then Bogdan |
| S11-R5 | another user's item gives 404 on read, update and delete | [routes/teme.js#L32-L44 (loadTema)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/routes/teme.js#L32-L44) | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id | [routes/teme.js](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/src/routes/teme.js) | search for `DEMO_USER_ID`, `req.body.user_id` |
| S11-R7 | refresh keeps the session, logout closes it | [AuthContext.jsx#L7-L44](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/src/auth/AuthContext.jsx#L7-L44) | refresh, then Ieșire |
| S11-R8 | README Stage 11 section + AI log | [readme.md](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/readme.md), [ai-log/etapa-11.md](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/ai-log/etapa-11.md) | read |
| S11-R9 | commit "Stage 11" pushed | [commit history](https://github.com/RobertPru/Prunescu_Robert_proiectTW/commits/main) | commit history |

## Stage 12: Checklist
| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S12-R1 | on a clean clone, compose up --build starts all three services | [docker-compose.yml](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/docker-compose.yml), [backend/Dockerfile](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/Dockerfile), [frontend/Dockerfile](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/Dockerfile) | clone, `cp .env.example .env`, up |
| S12-R2 | app opens on 8080 and login works | [docker-compose.yml#L32 (CORS_ORIGIN)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/docker-compose.yml#L32), [#L51 (VITE_API_URL)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/docker-compose.yml#L51) | open localhost:8080 |
| S12-R3 | refresh on a detail page is not a 404 | [frontend/nginx.conf#L9 (try_files)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/nginx.conf#L9) | refresh /teme/1 |
| S12-R4 | data survives compose down + up | [docker-compose.yml (db_data)](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/docker-compose.yml#L16) | down, up, check |
| S12-R5 | .env.example in the repo, .env not | [.env.example](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/.env.example), [.gitignore](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/.gitignore) | repo file list |
| S12-R6 | package-lock.json committed for both projects | [backend/package-lock.json](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/backend/package-lock.json), [frontend/package-lock.json](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/package-lock.json) | repo file list |
| S12-R7 | README Stage 12 section + AI log | [readme.md](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/readme.md), [ai-log/etapa-12.md](https://github.com/RobertPru/Prunescu_Robert_proiectTW/blob/main/frontend/ai-log/etapa-12.md) | read |
| S12-R8 | commit "Stage 12" pushed | [commit history](https://github.com/RobertPru/Prunescu_Robert_proiectTW/commits/main) | commit history |
