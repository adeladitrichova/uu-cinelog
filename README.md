# CineLog (uu-cinelog)

## What it is

**CineLog** is a small backend for tracking movies and reviews. You can store movies (title, year, genre, director), attach ratings (1–5) and review text, delete reviews, and list movies with an **average rating** derived from saved reviews.

It is a **REST API built with Express.js**; data is stored in local JSON files under `db/` (no traditional database). The repo also includes a **minimal test page** (`public/index.html`) for trying the endpoints manually in a browser.

---

## Overview

| Area | Description |
|------|-------------|
| Backend | Node.js, Express: `routes` → `controllers` → `validators` → `dao` |
| Storage | `db/movies.json`, `db/reviews.json` |
| Test UI | After starting the server, open the root URL `/` |

---

## How to run

1. Install dependencies from the project root:

   ```bash
   npm install
   ```

2. Start the server:

   ```bash
   npm start
   ```

   Auto-restart on file changes (Node 18+):

   ```bash
   npm run dev
   ```

3. Default port is **3000**. The API listens at e.g. `http://localhost:3000`.

   - Health check: `GET /health`
   - Barebones test UI in the browser: **`http://localhost:3000/`** (must be served by the running app, not opened as a local file)

4. Use a different port (optional):

   ```bash
   PORT=8080 npm start
   ```

---

## Main endpoints

| Name | Method | Path | Description |
|------|--------|------|-------------|
| `movie/create` | `POST` | `/movie/create` | Persists a new movie after validating uniqueness (**title + year**). |
| `movie/list` | `GET` | `/movie/list` | Returns all movies (each includes **`averageRating`** from linked reviews). |
| `movie/get` | `GET` | `/movie/get?id=` | Returns one movie by ID plus its reviews. |
| `movie/update` | `POST` | `/movie/update` | Updates a movie by **id**; rejects if another movie already has the same **title + year**. |
| `review/create` | `POST` | `/review/create` | Adds a review linked to **movieId** (movie must exist). |
| `review/delete` | `DELETE` | `/review/delete?id=` | Removes a review by ID from `reviews.json`. |
| `review/listByMovie` | `GET` | `/review/listByMovie?movieId=` | Returns all reviews whose **movieId** matches (movie must exist). |
