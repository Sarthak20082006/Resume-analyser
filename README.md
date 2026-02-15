# 🧠 AI Resume Analyzer

A modern, full-stack AI-powered Resume Analyzer that parses resumes (PDF/DOCX), extracts skills using NLP, generates ATS compatibility scores, recommends matching job roles, and provides actionable improvement suggestions.

![Resume Analyzer Screenshot](screenshots/screenshot-placeholder.png)

## ✨ Features

| Feature | Description |
|---|---|
| **Resume Upload** | Drag & drop PDF/DOCX upload with validation |
| **AI Skill Extraction** | NLP-powered detection of 120+ technical skills with confidence scores |
| **ATS Score** | 0–100 score based on keywords, formatting, sections, and skills |
| **Job Role Matching** | Smart recommendations from 15 tech roles based on skill overlap |
| **Improvement Tips** | Categorized suggestions (skills, content, formatting, ATS) with severity levels |
| **Section Strength** | Per-section quality analysis (Contact, Skills, Experience, Education, etc.) |
| **Keyword Heatmap** | Visual word frequency analysis |
| **Analysis History** | Stores last 5 analyses with score history graph |
| **Dark/Light Mode** | Smooth theme toggle with glassmorphism design |

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite + Tailwind CSS |
| Backend | Python FastAPI |
| NLP | spaCy (`en_core_web_sm`) |
| Database | SQLite (built-in, zero config) |
| File Parsing | pdfplumber (PDF), python-docx (DOCX) |

## 📁 Project Structure

```
resume-analyzer/
├── backend/
│   ├── app/
│   │   ├── routes/         # API endpoints (upload, history)
│   │   ├── services/       # Core logic (parser, extractor, skills, scorer, recommender, suggestions)
│   │   ├── models/         # Pydantic schemas
│   │   └── utils/          # Skills dataset, job roles, helpers
│   ├── main.py             # FastAPI entry point
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variable template
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages (Upload, Results, History)
│   │   └── services/       # API service layer
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Python 3.10+** — [Download](https://python.org)
- **Node.js 18+** — [Download](https://nodejs.org)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create a virtual environment (recommended)
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux

# Install Python dependencies
pip install -r requirements.txt

# Download the spaCy English model
python -m spacy download en_core_web_sm

# Copy environment variables
copy .env.example .env       # Windows
# cp .env.example .env       # Mac/Linux

# Start the backend server
python main.py
```

The API will be running at `http://localhost:8000`. Visit `http://localhost:8000/docs` for the Swagger UI.

### 2. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be running at `http://localhost:5173`.

### 3. Use the App

1. Open `http://localhost:5173` in your browser
2. Upload a PDF or DOCX resume
3. Click **Analyze Resume**
4. View your ATS score, detected skills, job recommendations, and improvement tips

## 📸 Screenshots

> Replace these placeholders with actual screenshots

| Upload Page | Results Dashboard |
|---|---|
| ![Upload](screenshots/upload-placeholder.png) | ![Results](screenshots/results-placeholder.png) |

## 🔧 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/upload` | Upload and analyze a resume |
| `GET` | `/api/history` | Get analysis history (last 5) |
| `GET` | `/api/history/{id}` | Get specific analysis details |
| `DELETE` | `/api/history/{id}` | Delete an analysis entry |
| `GET` | `/docs` | Swagger API documentation |

## 🌐 Environment Variables

| Variable | Default | Description |
|---|---|---|
| `HOST` | `0.0.0.0` | Backend server host |
| `PORT` | `8000` | Backend server port |
| `ALLOWED_ORIGINS` | `http://localhost:5173` | CORS allowed origins |

## 📦 Deployment

### Simple Deployment

1. **Backend**: Deploy to any Python hosting (Railway, Render, PythonAnywhere)
2. **Frontend**: Build with `npm run build` and deploy the `dist/` folder to Vercel, Netlify, or any static host

```bash
# Build frontend for production
cd frontend
npm run build
```

### Environment Setup

- Set `ALLOWED_ORIGINS` to your frontend's production URL
- Ensure Python 3.10+ and the spaCy model are installed on the server

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using React, FastAPI, and spaCy
