# Healthcare Cost Intelligence Platform

This project consists of a Next.js frontend and a FastAPI backend.

## Prerequisites

- Node.js (v18 or higher recommended)
- Python (v3.9 or higher recommended)

## Getting Started

### 1. Backend Setup

The backend is built with FastAPI and handles the logic for signals, scenarios, and chat.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   # Create venv
   python3 -m venv venv

   # Activate venv (Mac/Linux)
   source venv/bin/activate
   
   # Activate venv (Windows)
   # venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the server:
   ```bash
   python main.py
   ```
   *Alternative:* `uvicorn main:app --reload`
   
   The backend will start at `http://localhost:8000`.

### 2. Frontend Setup

The frontend is a Next.js application.

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:3000`.

## Project Structure

- **backend/**: Contains `main.py` (FastAPI app) and `requirements.txt`.
- **frontend/**: Contains the Next.js application code.
