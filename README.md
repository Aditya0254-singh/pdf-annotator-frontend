# PDF Annotator Frontend

## Overview
This is the frontend for the PDF Annotator full-stack application.  
It allows users to:

- Register and log in using email/password (JWT-based authentication)
- Upload PDF files
- View PDFs with pagination and zoom support
- Highlight text within PDFs
- Persist and restore highlights from the backend
- Manage all uploaded PDFs in a personal library dashboard

---

## Tech Stack
- React + TypeScript (Vite)
- react-pdf / pdfjs-dist for PDF rendering
- Axios for API calls
- JWT for authentication
- TailwindCSS (optional styling)

---

## Setup Instructions

1. Clone this repo:
   ```bash
   git clone https://github.com/Aditya0254-singh/pdf-annotator-frontend.git
   cd pdf-annotator-frontend
   
2. Install dependencies:
   npm install
   
3. Create a .env file (you can copy .env.example) with your backend API URL:
   VITE_API_BASE_URL=http://localhost:4000/api

4. Start the development server:
   npm run dev
   
5. Open in browser:
   http://localhost:5173

---

Notes

Make sure your backend is running on http://localhost:4000 before starting the frontend.

Each PDF is tracked with a UUID, and all highlights are stored per user account.

---

Test Login:
If you don’t have an account, sign up via the frontend.
Your JWT token will be saved in localStorage and used for all requests.

---

## Final Step: Push to GitHub

Create a **new repo named `pdf-annotator-frontend`** on GitHub, then push your frontend code:

```bash
cd D:\pdf-annotator-backend\pdf-annotator-frontend

git init
git add .
git commit -m "Initial frontend commit"
git branch -M main
git remote add origin https://github.com/<your-username>/pdf-annotator-frontend.git
git push -u origin main
