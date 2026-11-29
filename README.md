# 🌾 Smart Agriculture Information Portal

An interactive web-based agricultural information system designed to provide useful agricultural information and resources to farmers in Maharashtra.

## 📌 About the Project

The **Smart Agriculture Information Portal** is a web application developed to help farmers access agricultural information through a simple and user-friendly interface.

It provides information about crops, soil types, fertilizers, rainfall, irrigation, and crop yield prediction. It also includes an interactive Maharashtra district map and a search facility.

## 🎯 Objectives

- Provide useful agricultural information in one place.
- Help farmers understand crop and soil-related information.
- Estimate crop yield using rainfall, fertilizer, and field area.
- Provide district-wise agricultural information.
- Make agricultural information easier to access.

## ✨ Features

- **Login System:** User login and registration with demo authentication.
- **Dashboard:** Displays agricultural statistics and information.
- **Crop Information:** Provides information about different crops.
- **Soil Information:** Displays details about different soil types.
- **Fertilizer Information:** Provides fertilizer-related data.
- **Crop Yield Prediction:** Estimates crop yield using rainfall, fertilizer quantity, and land area.
- **Interactive Maharashtra Map:** Displays district-wise agricultural information.
- **Search Facility:** Search for districts and villages.
- **Data Visualization:** Displays agricultural data using interactive charts.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (JSX) | Application logic |
| Vite | Development and build tool |
| Tailwind CSS | Styling |
| React Router | Page navigation |
| Recharts | Data visualization |
| Leaflet | Interactive maps |
| JSON | Demo user data |

## 📂 Project Structure

```text
Smart-Agriculture-Information-Portal/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── README.md
│
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    │
    ├── data/
    │   ├── users.json
    │   └── agriculture.js
    │
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Sidebar.jsx
    │   ├── ProtectedRoute.jsx
    │   └── MapView.jsx
    │
    └── pages/
        ├── Login.jsx
        ├── Dashboard.jsx
        ├── Prediction.jsx
        ├── MapPage.jsx
        └── Search.jsx
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Open the project folder**

```bash
cd Smart-Agriculture-Information-Portal
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open in browser**

```text
http://localhost:5173
```

## 📊 Crop Yield Prediction

The application estimates crop yield using three main inputs:

- Rainfall (mm)
- Fertilizer quantity (kg/ha)
- Land area (hectares)

The project uses the following simplified formula:

```text
Yield per hectare =
25 × (Rainfall / 800) × (Fertilizer / 200)

Total Yield =
Yield per hectare × Land Area
```

The result is an estimated value based on the project's demo calculation, not a scientifically validated agricultural prediction.

## 🗺️ Interactive Maharashtra Map

The application uses Leaflet and OpenStreetMap to display an interactive map.

Users can explore Maharashtra districts and access related agricultural information.

**Note:** An internet connection is required to load OpenStreetMap tiles.

## 📈 Data Visualization

The dashboard displays agricultural information through charts, including:

- Crop production chart
- Monthly rainfall chart
- Soil type distribution
- Irrigation information
- Fertilizer comparison
- Crop summary table

## 🔐 Authentication

The project uses a basic demo authentication system with JSON-based user data and browser session storage.

It is intended for academic demonstration and is not a production-ready authentication system. No real passwords or sensitive credentials should be committed to the public repository.

## 🚀 Future Scope

- Integration with real-time weather APIs.
- Machine learning-based crop yield prediction.
- Government agricultural scheme information.
- Database integration for storing farmer details.
- Multilingual support (Marathi, Hindi, and English).
- Mobile application development.

## 👩‍💻 Project Information

**Project Name:** Smart Agriculture Information Portal

**Department:** Computer Science and Engineering

**Project Type:** Academic Project

**Technology:** React.js, JavaScript, Vite, Tailwind CSS

### 👥 Team Members

1. Vaidehi Patle
2. Neha Bawane
3. Vaibhavi Narawade
4. Divya Bhagat

---

⭐ *Developed as an academic project with the aim of making agricultural information more accessible and useful for farmers.*
