# Latest Portfolio Project

A Django backend with a React (Vite) frontend for managing portfolios and stocks.

## Prerequisites

- Python 3.11+
- Node.js 18+ and npm

## Backend (Django)

- Open a terminal in `backend`
- (Optional) create and activate a virtual environment:
  - `python -m venv .venv`
  - Windows: `.venv\Scripts\activate`
- Install dependencies if needed (no requirements file is present):
  - `pip install django djangorestframework django-cors-headers`
- Apply migrations:
  - `python manage.py migrate`
- Start the server:
  - `python manage.py runserver`
- Backend runs at `http://localhost:8000/`

## Frontend (Vite + React)

- Open a terminal in `frontend`
- Install dependencies:
  - `npm install`
- Start the dev server:
  - `npm run dev`
- Frontend runs at `http://localhost:5173/`

## Dev Proxy

- API requests from the frontend to paths under `/api` are proxied to the backend (`http://localhost:8000`) via the Vite dev server configuration.

## Default Endpoints

- Auth: `/api/auth/signup/`, `/api/auth/token/`
- Portfolios: `/api/portfolios/`, `/api/portfolios/{pkey}/stocks/`
- Stocks: `/api/stocks/`, `/api/stocks/{id}/opportunity/`, `/api/stocks/yf/`, `/api/stocks/refresh_prices/`

## Notes

- If packages are missing in your Python environment, install them with `pip` as shown above.
- Ensure both servers are running for the app to function: backend (8000) and frontend (5173).
