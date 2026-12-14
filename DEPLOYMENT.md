# Deployment setup

The application has three independently deployed parts: the API (`backend`), the landing page (`frontend`), and the trading dashboard (`dashboard`).

## Backend

Configure these environment variables on the API host:

- `MONGO_URL`: connection string for the MongoDB database.
- `PORT`: optional; most hosts provide this automatically.
- `CORS_ORIGINS`: comma-separated, exact origins for the deployed landing page and dashboard, including `https://` and without trailing slashes. For local development, use `http://localhost:3000,http://localhost:3001`.

Run `npm start` with `backend` as the service root. The API waits for MongoDB before listening; `/health` reports API and database status. Portfolio and order endpoints are publicly accessible and do not create or validate login sessions.

## Frontends

Set `REACT_APP_API_URL` to the deployed API base URL on **both** frontend and dashboard hosting services. Set `REACT_APP_DASHBOARD_URL` on the frontend to the dashboard's URL. For example, use the same `https://your-api.example.com` value for the landing page and dashboard API requests. Create React App reads these values at build time, so set them before building or trigger new builds after changing them. The dashboard fails immediately without `REACT_APP_API_URL` in a production build; signup shows a configuration error rather than trying localhost.

Build each service from its own directory with `npm run build`. Keep the API URL free of a trailing slash (the clients also normalize trailing slashes).

## Optional demo data

To insert example holdings and positions, run `npm run seed` from `backend` with `MONGO_URL` configured. The command skips each collection when it already contains records and can be safely rerun.

The included market records are demo data, not live portfolio information.
