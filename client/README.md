# EnvDrop — Ephemeral `.env` & Code Snippet Sharer

**EnvDrop** is a lightweight full-stack MERN web application designed for developers and DevOps engineers to securely share temporary environment variables (`.env`), configuration files, and debug logs via short, self-destructing links—without leaving sensitive text sitting indefinitely in chat threads or emails.

---

## 1. Features & Functionality

* **Ephemeral Snippet Creation:** Paste `.env` secrets, JSON configs, or code snippets with an optional title and generate a unique 8-character share URL (`/s/:slug`).
* **Configurable Time-To-Live (TTL):** Choose automatic expiration windows (1 minute, 15 minutes, 1 hour, or 24 hours). Expired records are automatically purged by MongoDB's native TTL index (`expiresAt`).
* **Burn-After-Read Mode:** Optionally mark a snippet for single-view access so it is deleted from MongoDB immediately after the first retrieval.
* **Validation & Error Handling:** Rejects empty submissions (`400 Bad Request`), gracefully handles expired or already-burned links (`404 Not Found`), and guards React view renders against accidental double-consumption.

---

## 2. Technologies Used

* **Frontend:** React.js (Vite), React Router DOM, Axios
* **Backend:** Node.js, Express.js, `nanoid`, `dotenv`, `cors`
* **Database:** MongoDB Atlas & Mongoose ODM (using native TTL indexing)
* **Development & AI Tooling:** VS Code, Code0 (`frigga.code0`) with GitHub Copilot CLI, Git & GitHub

---

## 3. Application Architecture





## 4. Setup and Installation Instruction
**Prerequisites**
* Nodejs - v18+ recommended
* A MongoDB Atlas cluster or local MongoDB instence

**Step 1: Clone The Repository**

**Step 2: Configure and Install Backend - server/**

```Bash
cd server
npm install
```
Creat `.env` file inside `sever/`:


```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/envdrop?retryWrites=true&w=majority
```

**Step 3: Install Frountend - client/**
```bash
cd ../client
npm install
```

## 5. Instructions to Run the Application
**1. Start the Backend Server (in Terminal 1):**
```bash
cd server
node server.js
```
Expected output: `MongoDB connected` and `Server running on port 5000.`

**2. Start the React Frountend (in Terminal 2):**
```bash
cd client
npm run dev
```
Open the local URL shown by Vite (typically `http://localhost:5173`).

## 6. Testing, Screenshots & Known Limitations
**Tested Workflows**
* **Create & Retrieve:** Created a snippet with a 1-hour TTL and verified retrieval at `/s/:slug.`
* **Burn-After-Read:** Enabled burn-after-read, opened the link once to view content, and refreshed to confirm a `404` expired/burned message.
* **Validation:** Submitted an empty textarea and confirmed a `400` validation error message appeared without crashing the server.
* **TTL Expiry:** Created a 1-minute snippet and verified automatic expiration handling.

## 7. AI Development Experience (Code0)
During development, I used the Code0 VS Code Extension (`frigga.code0`) alongside GitHub Copilot CLI to review backend route logic, structure schemas, verify frontend state behavior, and troubleshoot environment configuration. Rather than accepting suggestions blindly, I scoped prompts to specific files, reviewed every diff manually, and tested all API and UI paths against a live MongoDB Atlas cluster.

## 8. Specific Tasks Completed with Code0
**Task 1:** Input Validation & Edge-Case Review in `server/routes/snippets.js`
* **How Code0 helped:** Prompted Code0 to audit POST `/api/snippets` and GET `/api/snippets/:slug` for input validation flaws, invalid ttlMinutes values, and error response consistency.

* **What I independently verified:** Tested sending empty strings, missing content, and malformed payloads via API requests to confirm the server returned clean `400` status codes rather than unhandled `500` errors.

* **Final outcome:** Hardened request validation and standardized JSON error responses across both endpoints.

**Task 2:** Mongoose Schema & TTL Expiration Setup (`server/models/Snippet.js`)
* **How Code0 helped**: Used Code0 to structure the `Snippet` Mongoose schema with unique `slug` indexing and MongoDB's `{ expires: 0 }` TTL index on expiresAt.

* **What I independently verified:** Connected the backend to MongoDB Atlas, inserted test documents, and confirmed in Atlas Data Explorer that expiresAt timestamps were stored properly and expired documents were purged.

* **Final outcome:** Implemented self-cleaning ephemeral storage without requiring a separate background cron job.

**Task 3:** React Burn-After-Read Fetch Guard (`client/src/pages/ViewSnippet.jsx`)
* **How Code0 helped:** Used Code0 to inspect `ViewSnippet.jsx` for double-fetch issues caused by React StrictMode mounting effects twice in development—which would prematurely delete burn-after-read snippets before the user saw them.

* **What I independently verified:** Tested a burn-after-read link in the browser with DevTools Network tab open to verify only a single `GET /api/snippets/:slug` request fired on load, followed by `404` on reload.

* **Final outcome:** Guarded the `useEffect` fetch with a `useRef` flag so single-view snippets display reliably on first open and delete immediately afterward.

**Task 4:** Workspace Scoping & Environment Troubleshooting
* **How Code0 helped:** Diagnosed workspace visibility when Code0's agent session initially pointed to a frontend-only directory and resolved local `environment/CLI` connectivity issues during setup.

* **What I independently verified:** Verified repository structure from the root folder (`server/ and client/`), confirmed `.env` exclusion in `.gitignore`, and ran end-to-end tests across both servers.

* **Final outcome:** Established a clean full-stack monorepo layout ready for evaluation.