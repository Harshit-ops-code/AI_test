# AI Coding Coach Pro

This project consists of a React frontend and a Python (FastAPI/Uvicorn) backend.

## Prerequisites

- **Node.js**: Verify with `node -v`
- **Python**: Verify with `python --version`

## Getting Started

### 1. Backend

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
python -m venv venv
# Activate virtual environment:
# Windows: venv\Scripts\activate
# Unix/Mac: source venv/bin/activate
pip install -r requirements.txt
python main.py
```

The server will start at `http://localhost:8000`.

### 2. Frontend

Open a **new terminal** and navigate to the `frontend` directory:

```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:5173`.

## Building for Production

To create a production build of the frontend:

```bash
cd frontend
npm run build
```

This will generate the static files in the `dist` directory.
