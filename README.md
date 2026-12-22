<<<<<<< HEAD
# FocusFlow — AI-Powered Task & Productivity Management System

A full-stack React + Node/Express + MongoDB task manager based on the three supplied project screenshots.

## Features
- Register and log in with bcrypt password hashing and JWT authentication.
- User-specific task data (users cannot access another user's tasks).
- Create, view, edit, delete tasks; category, priority, status, due date and tags.
- Search and filter tasks; dashboard counts and completion progress.
- AI task breakdown endpoint. It currently returns clearly labelled local demo suggestions, so the app works without an AI API key.
- Responsive UI, validation, loading/error feedback, `.env.example`.

## Requirements
Install Node.js LTS and MongoDB Community Server (or use MongoDB Atlas). Verify with `node -v` and `npm -v`.


## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/tasks` | List signed-in user's tasks; optional `search`, `status`, `priority`, `sort` |
| POST | `/api/tasks` | Create task |
| PATCH | `/api/tasks/:id` | Update own task |
| DELETE | `/api/tasks/:id` | Delete own task |
| POST | `/api/tasks/ai/breakdown` | Generate demo task steps |

All `/api/tasks` endpoints require `Authorization: Bearer <JWT>`.

## AI integration note
The task-breakdown route is a mock implementation and is intentionally labelled as such in the UI. To meet a live-AI requirement, replace that route's local `steps` array with a server-side call to your chosen AI provider. Store the provider key only in `backend/.env`, validate the response, and never expose the key in React or GitHub.


=======
# Ai_TaskFlow
>>>>>>> 17a8352c4062687a1750f7d6b1d366e5fa057036
