# 🌾 Smart Agriculture Information Portal

> A web-based agricultural information system for Maharashtra farmers.
> Built as a 3rd Year Computer Science Engineering project.
>
> **Team:** Divya Bhagat | **Department:** CSE | **Section:** 3rd Year

---

## What is this project?

This is a **digital portal** for farmers and researchers in Maharashtra, India. Instead of manually searching for agricultural data, a user can:

- Log in and see a **visual dashboard** of crop, soil, fertilizer, and rainfall data
- **Predict crop yield** by entering rainfall, fertilizer amount, and field area
- See all districts on an **interactive map** with agricultural details
- **Search any district or village** and see what crops grow there

Think of it as a simple, offline-friendly version of a government agriculture website — but much easier to use.

---

## Tech Stack

| Technology | What it does in this project |
|---|---|
| **React** (v19) | Builds the UI — every page and button is a React component |
| **Vite** | Development server and build tool (replaces Create React App, much faster) |
| **React Router** | Handles navigation between pages (`/dashboard`, `/map`, etc.) |
| **Recharts** | Draws all the charts (bar, pie, line charts on the Dashboard) |
| **Leaflet + React-Leaflet** | Renders the interactive Maharashtra map with clickable markers |
| **Tailwind CSS** | Utility-based CSS — styles everything without writing a separate `.css` file |
| **Plain JavaScript (JSX)** | No TypeScript — all files are `.jsx` or `.js` |

---

## How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open your browser at `http://localhost:5173`

```bash
# To create a production build
npm run build

# To preview the production build
npm run preview
```

---

## Login Credentials

The login is **fully static** — no database, no backend. Credentials are stored in `src/data/users.json`.

| Name | Email | Password | Role |
|---|---|---|---|
| Divya Bhagat | divya@agri.com | divya123 | Admin |
| Farmer Demo | farmer@agri.com | farmer123 | Farmer |
| Researcher | research@agri.com | research123 | Researcher |

> You can also click **Register** to create a temporary guest account (only lasts for the browser session).

---

## Project Structure

```
Agriculture/
│
├── index.html               # Entry HTML file — loads the React app
├── vite.config.js           # Vite configuration (plugins: React + Tailwind)
├── package.json             # Project dependencies and npm scripts
│
└── src/                     # ALL source code lives here
    │
    ├── main.jsx             # Entry point — mounts <App /> into index.html
    ├── App.jsx              # Root component — sets up all routes and layout
    ├── index.css            # Global CSS (imports Tailwind + Leaflet styles)
    │
    ├── data/                # Static data (no API calls)
    │   ├── users.json       # Login credentials (static, hardcoded)
    │   └── agriculture.js   # All crop/soil/rainfall data + predictYield()
    │
    ├── components/          # Reusable UI pieces used across multiple pages
    │   ├── Navbar.jsx       # Top bar with logo, username, logout button
    │   ├── Sidebar.jsx      # Left navigation menu with 4 links
    │   ├── ProtectedRoute.jsx  # Blocks access if not logged in
    │   └── MapView.jsx      # The actual Leaflet map with green markers
    │
    └── pages/               # One file per page/screen
        ├── Login.jsx        # Login + Register form
        ├── Dashboard.jsx    # Charts, stats cards, and crop table
        ├── Prediction.jsx   # Yield prediction with sliders
        ├── MapPage.jsx      # Maharashtra map with district info panel
        └── Search.jsx       # Search districts and villages
```

---

## File-by-File Explanation

### `src/main.jsx`
The very first file that runs. It finds the `<div id="root">` in `index.html` and renders the entire React app inside it. You never need to touch this file.

```jsx
createRoot(document.getElementById("root")).render(<App />);
```

---

### `src/App.jsx`
The **router** of the app. It defines which URL shows which page:

- `/` → Login page
- `/dashboard` → Dashboard
- `/prediction` → Yield Prediction
- `/map` → Map View
- `/search` → District Search

It also wraps every portal page in `PortalLayout` (Navbar + Sidebar + main content area). Every protected route is wrapped in `<ProtectedRoute>` which redirects to login if the user is not logged in.

```
URL: /dashboard
→ ProtectedRoute checks sessionStorage for "agri_user"
→ If found: shows PortalLayout > Dashboard
→ If not found: redirects to / (Login)
```

---

### `src/data/users.json`
A plain JSON file with 3 hardcoded user accounts. When a user logs in, their credentials are matched against this file. No API call, no database — just a `.find()` on the array.

---

### `src/data/agriculture.js`
The brain of the data layer. Contains:

- `districts` — array of 10 Maharashtra districts with coordinates, crops, soil type, and rainfall
- `villages` — object mapping each district to a list of village names
- `cropData` — production/area/yield numbers for 8 major crops
- `fertilizerData` — usage stats for 6 fertilizer types
- `soilData` — percentage distribution of 5 soil types
- `irrigationData` — percentage of each irrigation method used
- `monthlyRainfall` — average mm of rain per month (Jan–Dec)
- `predictYield(rainfall, fertilizer, area)` — a math formula that estimates crop yield in quintals

**How predictYield works:**
```
yieldPerHa = 25 × (rainfall / 800) × (fertilizer / 200)
totalYield  = yieldPerHa × area
```
Both factors are capped so extreme values don't give impossible results.

---

### `src/components/Navbar.jsx`
The green top bar. It:
- Reads the logged-in user from `sessionStorage`
- Shows their name and role
- Has a **Logout** button that clears `sessionStorage` and redirects to `/`

---

### `src/components/Sidebar.jsx`
The left navigation menu. Uses `<NavLink>` from React Router — it automatically highlights the current page's link with a brighter green background.

---

### `src/components/ProtectedRoute.jsx`
A tiny but important component. It checks if `"agri_user"` exists in `sessionStorage`. If yes, it renders the child page. If no, it redirects to `/` (Login). This prevents anyone from accessing `/dashboard` directly without logging in.

---

### `src/components/MapView.jsx`
Wraps the Leaflet map library inside a React component. Key things:
- `MapContainer` — creates the map canvas
- `TileLayer` — loads the OpenStreetMap tile images (the actual map visuals)
- `Marker` — places a green pin for each district
- `Popup` — shows crop/soil info when you click a marker
- `FlyTo` — smoothly animates the map to a selected district using `map.flyTo()`

The marker icon fix at the top is a known Leaflet+Vite quirk — without it, marker images break.

---

### `src/pages/Login.jsx`
Two-tab form: **Sign In** and **Register**.

**Sign In flow:**
1. User enters email + password
2. Code does `users.find(u => u.email === email && u.password === password)`
3. If matched → saves user object to `sessionStorage` → navigates to `/dashboard`
4. If not matched → shows error message

**Register flow:**
Since there's no backend, it just creates a temporary guest object and saves it to `sessionStorage`. The account disappears when the browser tab closes.

---

### `src/pages/Dashboard.jsx`
The main overview screen. Shows:

| Section | Chart Type | Data Source |
|---|---|---|
| 4 stat cards | Plain divs | Hardcoded numbers |
| Crop Production | Bar Chart | `cropData` |
| Monthly Rainfall | Line Chart | `monthlyRainfall` |
| Soil Distribution | Pie Chart | `soilData` |
| Irrigation Methods | Donut Chart | `irrigationData` |
| Fertilizer Usage | Horizontal Bar | `fertilizerData` |
| Crop Summary | HTML Table | `cropData` |

All charts are from **Recharts** — a React chart library that uses SVG.

---

### `src/pages/Prediction.jsx`
Three sliders let the user set:
- **Rainfall** (100–2000 mm)
- **Fertilizer** (0–500 kg/ha)
- **Area** (0.5–50 hectares)

When **Predict Yield** is clicked, it calls `predictYield(rainfall, fertilizer, area)` from the data file and shows the result in quintals.

Also shows a **Scenario Comparison** bar chart comparing 4 preset conditions (Low / Average / Good / Excellent season).

---

### `src/pages/MapPage.jsx`
Splits the screen into:
- **Left (2/3):** The interactive Leaflet map with a green marker for each district
- **Right (1/3):** An info panel showing the selected district's soil, rainfall, and crops + a scrollable list of all districts

Clicking a marker OR a district name in the list updates the info panel and flies the map to that location.

---

### `src/pages/Search.jsx`
A search box that filters in real time:
- **District cards** — show soil type, rainfall, and crops as tags. Click to expand villages.
- **Village results** — if the search term matches a village name, those appear above the district cards showing which district they belong to.

No API calls — everything is filtered with `.filter()` on the local data arrays.

---

## How Authentication Works (No Backend)

```
User submits login form
        ↓
Compare against users.json array
        ↓
Match found?
  YES → Save user object to sessionStorage → Go to /dashboard
  NO  → Show error message

On every protected page:
  ProtectedRoute checks sessionStorage
  Found → Show page
  Not found → Redirect to /

Logout:
  Remove item from sessionStorage → Redirect to /
```

`sessionStorage` is used instead of `localStorage` so the session automatically ends when the browser tab is closed.

---

## How the Charts Work

All charts use **Recharts**. The pattern is always the same:

```jsx
<ResponsiveContainer width="100%" height={260}>
  <BarChart data={cropData}>           // pass the data array
    <XAxis dataKey="crop" />           // which field goes on X axis
    <YAxis />
    <Tooltip />                        // hover popup
    <Bar dataKey="production" />       // which field is the bar height
  </BarChart>
</ResponsiveContainer>
```

`ResponsiveContainer` makes the chart resize automatically with the window.

---

## How the Map Works

```
React-Leaflet (React wrapper)
        ↓
Leaflet.js (actual map engine)
        ↓
OpenStreetMap tiles (free map images loaded from the internet)
```

The map needs an internet connection to load the tile images (the actual map background). The district markers and data are all local.

---

## Data Flow Summary

```
users.json          →  Login.jsx (authentication)
agriculture.js      →  Dashboard.jsx (all charts)
                    →  Prediction.jsx (yield formula)
                    →  MapPage.jsx (district markers + info)
                    →  Search.jsx (filter districts/villages)
sessionStorage      →  ProtectedRoute.jsx (access control)
                    →  Navbar.jsx (show username)
```

---

## Future Scope (What Can Be Added)

- Connect a real database (MongoDB / PostgreSQL) for actual farmer data
- Add a weather API (OpenWeatherMap) for live rainfall data
- Machine learning model for more accurate yield prediction
- Government scheme recommendations based on district and crop
- Mobile app version using React Native
- Multi-language support (Marathi, Hindi)

---

## Project Info

| Detail | Value |
|---|---|
| College Project | 3rd Year CSE |
| Team Member | Divya Bhagat |
| Frontend | React + Vite + Tailwind CSS |
| Language | JavaScript (JSX) |
| Charts | Recharts |
| Maps | Leaflet + React-Leaflet |
| Auth | Static JSON (no backend) |
| Data | Hardcoded mock data (Maharashtra) |
