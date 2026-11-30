# AquaTrace

**Satellite Radar (SAR) + Spatio-Temporal AIS Correlation & Marine Oil Spill Attribution Platform**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-00A8E8?style=for-the-badge&logo=react&logoColor=white)](package.json)
[![TypeScript 5.7](https://img.shields.io/badge/TypeScript-5.7-0F2537?style=for-the-badge&logo=typescript&logoColor=white)](package.json)
[![Vite 8](https://img.shields.io/badge/Vite-8-111111?style=for-the-badge&logo=vite&logoColor=white)](vite.config.ts)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python-10B981?style=for-the-badge&logo=fastapi&logoColor=white)](api_server.py)

AquaTrace detects marine oil slicks from **Sentinel-1 Synthetic Aperture Radar (SAR)** imagery, models oil slick drift forward and backward in time using metocean forcing, and correlates **Automatic Identification System (AIS)** vessel trajectories with **XGBoost + TreeSHAP** explainability to rank suspected polluters and generate forensic **MARPOL Annex I** dossiers.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
  - [Frontend (`package.json`)](#frontend-packagejson)
  - [Python SAR, Drift & ML Backend (`requirements.txt`)](#python-sar-drift--ml-backend-requirementstxt)
  - [Live AIS Streaming Server (`live_track_ship/package.json`)](#live-ais-streaming-server-live_track_shippackagejson)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
  - [Run Services Locally](#run-services-locally)
  - [Build, Type-Check, Format & Test](#build-type-check-format--test)
  - [Vercel Deployment (Frontend)](#vercel-deployment-frontend)
- [Project Structure](#project-structure)
- [Contributing & License](#contributing--license)

---

## Features

- **Command Dashboard (`/`)**:
  - Interactive **Three.js** 3D tanker visualization (`src/components/ShipScene.tsx`) with animated ocean shaders and radar sweeps.
  - 3D tilted SAR + AIS tactical map (`src/components/OceanMap.tsx`) with toggleable `SAR`, `AIS`, and `DRIFT` layers and fullscreen mode.
  - Real-time telemetry ticker, 4-stage detection pipeline, metocean sea-state panel, highest-ranked suspect card, alert stream, correlation matrix, and incident dossier modal.
- **Who Discharged? Forensic Attribution Suite (`/who-discharged`)**:
  - Live FastAPI ROI analysis (`/api/v1/analyze`) with fallback demonstration data (`src/data.ts`).
  - Mobile-interactive suspect rankings (`All`, `High`, `Med`, `Low` filters + search) displaying Closest Point of Approach (CPA), transit time, drift alignment, and **XGBoost + TreeSHAP** attribution factor bars.
  - Hydrodynamic plume drift back-projection timeline and MARPOL 73/78 Annex I compliance audit.
- **SAR Lab & PDF Report (`/sar-lab`)**:
  - Upload Sentinel-1 SAR imagery (`.tif`, `.tiff`, `.png`, `.jpg`, `.npy`) to run **Neeraksh U-Net** slick segmentation and export calibrated forensic PDF reports.
- **Live AIS Vessel Tracker (`/tracker`)**:
  - Full-screen **MapLibre GL** vessel tracker (`public/tracker.html`) streaming live vessel positions over WebSockets (`ws://localhost:3001/ws`) from `live_track_ship/`.
  - Supports Esri World Imagery (Satellite), CARTO Positron (Light), and CARTO Dark Matter basemaps, vessel category/speed filters, search, labels/trails toggles, and raw AIS inspection.
- **Unified Python Orchestrator (`api_server.py`)**:
  - Chains CDSE Sentinel-1 GRD retrieval (`aquatrace_sar/cdse_client.py`), Neeraksh U-Net verification (`aquatrace_sar/detector.py`), Open-Meteo + Dąbrowska (2024) Semi-Markov elliptical drift modeling (`aquatrace_drift/model.py`), SQLite/CSV AIS track queries (`aquatrace_ais/`), and XGBoost + TreeSHAP culprit scoring (`aquatrace_ml/predictor.py`).

---

## Tech Stack

### Frontend (`package.json`)
- **Framework & Language**: React 19, TypeScript 5.7, Vite 8
- **Styling & UI**: Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React (`lucide-react`)
- **3D & Mapping**: Three.js (`three`), MapLibre GL (`maplibre-gl`)
- **Formatting**: `oxfmt`

### Python SAR, Drift & ML Backend (`requirements.txt`)
- **API Server**: FastAPI, Uvicorn (`uvicorn[standard]`), Pydantic, `python-dotenv`, Requests
- **SAR & Geospatial**: PyTorch (`torch`), `segmentation-models-pytorch`, `huggingface-hub`, `tifffile`, `scikit-image`, Shapely
- **Drift & ML Attribution**: NumPy, Pandas, SciPy, scikit-learn, XGBoost, `pytest`

### Live AIS Streaming Server (`live_track_ship/package.json`)
- **Runtime & Libraries**: Node.js (`>=18.0.0`), Express 5, `ws`, `cors`, `dotenv`

---

## Prerequisites

- **Node.js** `>=18.0.0` (`.mise.toml` targets Node `22` and `pnpm` `10.34.3`; `npm` also works)
- **Python** `3.10+` (for `api_server.py` and the ML/SAR packages in `requirements.txt`)
- **API Keys**:
  - `AISSTREAM_API_KEY`: Free key from [aisstream.io](https://aisstream.io) for real-time WebSocket vessel tracking in `live_track_ship/`.
  - `CDSE_CLIENT_ID` & `CDSE_CLIENT_SECRET`: OAuth client credentials from [Copernicus Data Space Ecosystem](https://dataspace.copernicus.eu) for live Sentinel-1 SAR scene queries.

---

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/drishyam27/Aquatrace.git
cd Aquatrace
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Live AIS Server Dependencies
```bash
cd live_track_ship
npm install
cd ..
```

### 4. Set Up Python Environment & Dependencies
```bash
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
```

### 5. Configure Environment Variables
Copy `.env.example` to `.env` in the root directory (and `live_track_ship/.env.example` to `live_track_ship/.env`):

```env
# Live Tracking Backend (live_track_ship/)
AISSTREAM_API_KEY=your_aisstream_api_key_here
PORT=3001
VESSEL_STALE_TIMEOUT_MS=7200000
NODE_ENV=development

# Copernicus Data Space Ecosystem (Sentinel-1 SAR)
CDSE_CLIENT_ID=your_cdse_client_id_here
CDSE_CLIENT_SECRET=your_cdse_client_secret_here
```

*(Optional)* `AIS_DB_PATH` defaults to `data/ais_tracks.db` in `api_server.py`.

---

## Usage

### Run Services Locally

1. **Start the Python FastAPI Backend** (port `8000`):
   ```bash
   python -m uvicorn api_server:app --host 0.0.0.0 --port 8000
   ```

2. **Start the Live AIS Node.js Server** (port `3001`):
   ```bash
   cd live_track_ship
   npm start
   # or for watch mode:
   npm run dev
   ```

3. **Start the Root React + Vite Frontend** (port `8443`):
   ```bash
   npm run dev
   ```
   The Vite dev server (`vite.config.ts`) automatically proxies `/api/v1` to `http://localhost:8000` and `/live` to `http://localhost:3001` (with WebSocket support). Open:
   - Dashboard: `http://localhost:8443/`
   - Who Discharged: `http://localhost:8443/who-discharged`
   - SAR Lab & PDF Report: `http://localhost:8443/sar-lab`
   - Live AIS Tracker: `http://localhost:8443/tracker`

*(Note: `start.bat` is also provided on Windows for launching all three services, targeting the `frontend/` directory by default.)*

### Build, Type-Check, Format & Test

```bash
# TypeScript type-check
npx tsc --noEmit

# Production Vite build (outputs to dist/)
npm run build

# Preview production build
npm run preview

# Format source files with oxfmt
npm run format

# Run Python test suite
pytest

# Run Live AIS WebSocket client test (while live_track_ship is running)
cd live_track_ship && npm run test:client
```

### Vercel Deployment (Frontend)
`vercel.json` and `.vercelignore` are configured to deploy the root Vite SPA (`npm run build` → `dist/`) with client-side rewrites for `/`, `/who-discharged`, `/sar-lab`, `/tracker`, and `/tracker.html`. Because `requirements.txt` includes `torch` (>250 MB serverless limit) and `live_track_ship/` requires persistent WebSockets, host `api_server.py` and `live_track_ship/` separately on a persistent container/VM platform (such as Render, Railway, or Fly.io) and set `VITE_FASTAPI_URL` in Vercel environment variables.

---

## Project Structure

```text
Aquatrace/
├── index.html                  # Root Vite HTML shell
├── package.json                # Root React/Vite dependencies and scripts
├── vite.config.ts              # Vite config, Tailwind CSS v4, and /api/v1 + /live proxies
├── vercel.json                 # Vercel SPA build & rewrite configuration
├── .vercelignore               # Excludes ML/Python backend & large assets from Vercel builds
├── .env.example                # Environment variable template
├── .mise.toml                  # Node.js (22) & pnpm (10.34.3) toolchain versions
├── api_server.py               # Unified FastAPI orchestrator (SAR -> Drift -> AIS -> XGBoost)
├── requirements.txt            # Python dependencies for SAR, drift, ML, and FastAPI
├── start.bat                   # Windows multi-service launcher script
├── public/
│   ├── favicon.png
│   └── tracker.html            # Standalone MapLibre GL Live AIS Tracker page
├── src/                        # Root React + TypeScript UI
│   ├── App.tsx                 # Client router dispatcher (/, /who-discharged, /sar-lab, /tracker)
│   ├── api.ts                  # FastAPI client & response mappers
│   ├── data.ts                 # Vessel attribution types & demonstration dataset
│   ├── index.css               # Tailwind CSS v4 theme & Neo-Brutalist styles
│   ├── main.tsx                # React DOM entrypoint
│   ├── router.ts               # Lightweight history/popstate router
│   ├── components/             # Dashboard UI, Three.js ShipScene, OceanMap, Matrix, DossierModal
│   └── pages/                  # WhoDischarged.tsx, SarLab.tsx, Tracker.tsx
├── aquatrace_sar/              # CDSE Sentinel-1 client, Neeraksh U-Net detector, PDF reporter
├── aquatrace_drift/            # Open-Meteo weather client & Semi-Markov elliptical drift model
├── aquatrace_ml/               # XGBoost + TreeSHAP culprit predictor & training notebook/scripts
├── aquatrace_ais/              # AIS loader, spatial-temporal attribution & scoring modules
├── live_track_ship/            # Express 5 + WebSocket server for AISStream.io live tracking
├── data/                       # Sample SAR cases (.npz) and demo AIS CSV data
├── test_images/                # Sample Sentinel-1 GeoTIFF & preview PNG test scenes
├── tests/                      # Python QA/step tests & live-tracking WebSocket test client
├── docs/                       # Methodology, architecture notes, and validation reports
├── frontend/                   # Upstream reference frontend copy
└── frontend_legacy/            # Legacy static HTML/CSS/JS frontend
```

---

## Contributing & License

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request.

Licensed under the **MIT License** — see [LICENSE](LICENSE) for details (`Copyright (c) 2026 Drishyam Debnath` and `Copyright (c) 2026 zaidsamii`).
