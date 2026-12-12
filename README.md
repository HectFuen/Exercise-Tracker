# Exercise Tracker

A full stack web application designed to help users record, manage, and track their exercises through a simple and intuitive interface.

## Features
- Create, view, edit, and delete exercise records.
- Track exercise names, repititions, weights, measurement units, and dates.
- Persistent data storage using MongoDB.
- Server-side input validation and error handling.
- Single-page application with client-side navigation.

## Tech Stack

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | REST API |
| React | Frontend interface |
| Node.js | Backend runtime |
| Mongoose | Database modeling |
| Vite | Frontend development and build tools |

## Getting Started 

### Backend

1. Navigate to the `backend` directory.
2. Run `npm ci`.
3. Create a `.env` file using `.env.example` as a template.
4. Configure your MongoDB connection string.
5. Run `node exercises_controller.mjs`.

### Frontend

1. Open a separate terminal.
2. Navigate to the `frontend` directory.
3. Run `npm ci`.
4. Run `npm run dev`.
5. Open `http://localhost:5173`.

## Project Status

- Development complete.
- All CRUD functionality tested successfully.
- Frontend production build verified.
- Frontend dependency audit reports zero vulnerabilities.
- One known moderate backend dependency vulnerability remains.

This project is intended for educational and portfolio purposes rather than production deployment.

## Author

**Hector Fuentes**

