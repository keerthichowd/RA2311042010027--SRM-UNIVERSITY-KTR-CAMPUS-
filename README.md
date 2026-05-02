# Campus Notifications System

## Overview

This project is a full-stack notification system that fetches and displays notifications from an external API. It includes a React frontend, a Node.js backend, and a custom logging middleware.

---

## Features

* Fetch notifications from external API
* Display notifications in UI
* Filter by type (Placement, Result, Event)
* Pagination support
* Priority-based sorting
* Logging middleware for tracking system activity

---

## Tech Stack

* Frontend: React.js
* Backend: Node.js, Express
* HTTP Client: Axios

---

## Project Structure

```
campus-notifications/
 ├── backend/
 ├── frontend/
 ├── logging_middleware/
 ├── notification_system_design.md
 └── README.md
```

---

## How to Run the Project

### 1. Run Backend

```
cd backend
npm install
npm run dev
```

Backend will run on:

```
http://localhost:5000
```

---

### 2. Run Frontend

```
cd frontend
npm install
npm start
```

Frontend will run on:

```
http://localhost:3000
```

---

## API Endpoints

* GET `/notifications` → Fetch all notifications
* GET `/notifications/top` → Fetch top priority notifications

---

## Logging Middleware

A custom logging function is implemented:

```
Log(stack, level, package, message)
```

* Logs are printed in console
* Logs are sent to external logging API
* Used across backend services and middleware

---

## Notes

* Make sure backend is running before starting frontend
* Do not include node_modules in submission
* Environment variables are stored in `.env`

---

## Status

Project is fully functional and ready for submission.
