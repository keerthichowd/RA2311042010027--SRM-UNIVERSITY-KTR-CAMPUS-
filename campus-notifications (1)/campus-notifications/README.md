# Campus Notifications System

## Run Order (follow this exactly)

---

### Step 1 — Get your credentials (do this ONCE, never again)

```bash
cd backend
npm install
node register.js
```

You'll see something like:
```
✅ Got your credentials! Copy these into your .env file:

CLIENT_ID=abc123
CLIENT_SECRET=xyz789
```

---

### Step 2 — Paste credentials into backend/.env

Open `backend/.env` and fill it in:

```
PORT=5000
API_BASE=http://20.207.122.201/evaluation-service
CLIENT_ID=abc123
CLIENT_SECRET=xyz789
```

---

### Step 3 — Start the backend

```bash
# inside the backend folder
npm run dev
```

You should see:
```
[INFO] [auth] Fetching access token...
[INFO] [auth] Token fetched and ready.
[INFO] [server] Server running at http://localhost:5000
```

If you see this — backend is working. ✅

---

### Step 4 — Start the frontend (new terminal)

```bash
cd frontend
npm install
npm start
```

Browser opens at http://localhost:3000 🚀

---

## Quick Test (optional)

Open your browser and go to:
- http://localhost:5000/notifications → all notifications
- http://localhost:5000/notifications/top → top 10 sorted

---

## Folder Structure

```
campus-notifications/
├── backend/
│   ├── register.js          ← run this ONCE to get credentials
│   ├── server.js            ← main entry point
│   ├── .env                 ← your credentials go here
│   ├── middleware/logger.js
│   ├── services/
│   │   ├── auth.js          ← handles token
│   │   └── notifications.js ← fetch + sort logic
│   ├── controllers/notifications.js
│   └── routes/notifications.js
└── frontend/
    ├── src/
    │   ├── App.js
    │   ├── api/index.js
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── NotificationCard.jsx
    │   ├── hooks/useNotifications.js
    │   ├── pages/
    │   │   ├── AllNotifications.jsx
    │   │   └── PriorityNotifications.jsx
    │   └── utils/logger.js
    └── public/index.html
```
