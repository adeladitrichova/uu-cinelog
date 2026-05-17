# CineLog (uu-cinelog)

## What it is

**CineLog** is a movie review app: store movies (title, year, genre, director), add star ratings (1–5) and review text, and browse your collection with **average ratings** computed from reviews.

The project is split into:

- **`backend/`** — Express REST API with JSON file storage
- **`frontend/`** — React SPA (Vite + React Router)

---

## Project structure

```
uu-cinelog/
├── backend/
│   ├── index.js          # API + serves UI in dev/prod
│   ├── controllers/
│   ├── dao/
│   ├── routes/
│   ├── validators/
│   └── db/               # movies.json, reviews.json
├── frontend/
│   └── src/              # React pages & components
└── package.json          # Root scripts (start, build:frontend, …)
```

---

## How to run

### Prerequisites

- **Node.js 18+**

### 1. Install dependencies

From the project root:

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Start the app (development)

From the project root:

```bash
npm start
```

This starts the API on **http://localhost:3000** and serves the React UI from **`frontend/src`** with hot reload (Vite middleware). Edit frontend files and refresh the browser to see changes.

Auto-restart the API when backend files change:

```bash
npm run dev
```

### 3. Production build (optional)

Build the frontend, then run the server in production mode (serves `frontend/dist`):

```bash
npm run build:frontend
npm run start:prod
```

### 4. Frontend-only dev (optional)

If you only work on the UI and the API is already on port 3000:

```bash
cd frontend && npm run dev
```

Opens **http://localhost:5173** with API requests proxied to port 3000.

### Port

Default port is **3000**. Override with:

```bash
PORT=8080 npm start
```

---

## Frontend

| Route | Page |
|-------|------|
| `/` | Movie list (genre filter, delete) |
| `/movie/create` | Add movie |
| `/movie/edit/:id` | Edit movie |
| `/movie/:id` | Movie detail, reviews, write review |
| `*` | 404 page |

**Stack:** React, React Router, plain CSS.

---

## API endpoints

Base URL: `http://localhost:3000`

| Name | Method | Path | Description |
|------|--------|------|-------------|
| Health | `GET` | `/health` | Service health check |
| `movie/list` | `GET` | `/movie/list` | All movies with **`averageRating`** |
| `movie/create` | `POST` | `/movie/create` | Create movie (unique **title + year**) |
| `movie/get` | `GET` | `/movie/get?id=` | One movie and its reviews |
| `movie/update` | `POST` | `/movie/update` | Update by **id** |
| `movie/delete` | `DELETE` | `/movie/delete?id=` | Delete movie and its reviews |
| `review/create` | `POST` | `/review/create` | Add review (**movieId**, rating 1–5, text) |
| `review/delete` | `DELETE` | `/review/delete?id=` | Delete review by ID |
| `review/listByMovie` | `GET` | `/review/listByMovie?movieId=` | Reviews for a movie |

---

## Backend layout

| Layer | Role |
|-------|------|
| `routes/` | HTTP paths |
| `controllers/` | Request handling |
| `validators/` | Input validation |
| `dao/` | Read/write `backend/db/*.json` |

---

## Scripts (root)

| Script | Description |
|--------|-------------|
| `npm start` | API + live React UI on port 3000 |
| `npm run dev` | Same, with `--watch` on the backend |
| `npm run start:prod` | API + built static UI from `frontend/dist` |
| `npm run build:frontend` | Production build of the React app |
