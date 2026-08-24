# Media Search

A React media discovery app for searching photos, videos, and GIFs from multiple public media APIs. Save results to a personal collection that persists in the browser.

## Features

- Search across photos, videos, and GIFs
- Switch media types with tabs
- Preview results in a responsive grid
- Save and remove media from a personal collection
- Persist the collection with `localStorage`
- Toast notifications for collection actions
- Client-side routing for search and collection pages

## Built With

- React 19
- Vite
- Redux Toolkit and React Redux
- React Router
- Tailwind CSS
- Axios
- React Toastify

## APIs

The app uses these services:

- [Unsplash](https://unsplash.com/developers) for photos
- [Pexels](https://www.pexels.com/api/) for videos
- [GIPHY](https://developers.giphy.com/) for GIFs

## Getting Started

### Prerequisites

- Node.js 18 or later
- API keys for Unsplash, Pexels, and GIPHY

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd first-redux-app
npm install
```

Create a `.env` file in the project root:

```env
VITE_UNSPLASH_KEY=your_unsplash_access_key
VITE_PEXELS_KEY=your_pexels_api_key
VITE_GIPHY_KEY=your_giphy_api_key
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal.

## Available Scripts

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run preview   # Preview the production build
npm run lint      # Run ESLint
```

## Project Structure

```text
src/
├── api/                 # API requests for photos, videos, and GIFs
├── components/         # Reusable UI components
├── pages/               # Home and collection pages
├── redux/
│   ├── features/        # Search and collection slices
│   └── store.js         # Redux store configuration
├── App.jsx              # Routes and application shell
└── main.jsx             # React entry point
```
