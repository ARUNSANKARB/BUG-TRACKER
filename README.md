# Bug Tracker

A production-ready bug tracker web application built with React, Tailwind CSS, Framer Motion, Axios, Node.js, Express, and MongoDB.

## Project structure

- `backend/` - Express API, JWT auth, MongoDB models, controllers, routes
- `frontend/` - Vite React app with Tailwind, responsive dashboard, bug management

## Local setup

### Backend

1. `cd backend`
2. Copy `.env.example` to `.env`
3. Set `MONGO_URI` and `JWT_SECRET`
4. `npm install`
5. `npm run dev`

### Frontend

1. `cd frontend`
2. Copy `.env.example` to `.env`
3. Set `VITE_API_URL=http://localhost:5000`
4. `npm install`
5. `npm run dev`

## Deployment

### Backend (Render)

1. Create a new Render Web Service
2. Connect your repository and select `backend/`
3. Set build command: `npm install && npm run build`
4. Set start command: `npm start`
5. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`

### Frontend (Vercel)

1. Create a new Vercel project from the repository
2. Select `frontend/` as the root
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable:
   - `VITE_API_URL` -> Render backend URL

## Environment variables

### backend/.env

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

### frontend/.env

```
VITE_API_URL=http://localhost:5000
```

## Notes

- Image uploads use base64 encoding for quick setup.
- Role-based users are supported via the `role` field in the user model.
- Admins can access extra dashboard details if assigned in MongoDB.

## Live URL

> Deploy the backend to Render and the frontend to Vercel to get a live URL.
