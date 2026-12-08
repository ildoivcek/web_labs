# Lab 9: React SPA — REST API Integration (`axios`)

Connected the `bunny-village` React frontend to the backend REST API for live data fetching and server-side filtering.

### Key Features
- HTTP requests handled via `axios` with API logic isolated in `src/api/itemsApi.js`
- `GET` requests for loading catalog items and applying URL query filter parameters
- Loading state feedback using a custom `Loader` spinner component
