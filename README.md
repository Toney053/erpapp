# Simple ERP Web Application

A lightweight ERP system designed to manage employees, projects, tasks, timelogs, and generate HR/Project Management reports.

## Tech Stack
* **Backend:** Python (FastAPI / SQLAlchemy)
* **Frontend:** React (Vite, TailwindCSS, Axios)
* **Database:** SQLite or PostgreSQL

---

## Project Structure

```text
simple-erp/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI application entry point
│   │   ├── database.py      # Database connection
│   │   ├── models.py        # SQLAlchemy models
│   │   ├── schemas.py       # Pydantic validation models
│   │   └── routers/         # API endpoints (employee, project, task, timelog, report)
│   ├── requirements.txt
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/      # UI components (Navbar, Sidebar, Tables, Forms)
    │   ├── features/        # Modules (Employee, Project, Task, Timelog, Report)
    │   ├── App.jsx
    │   └── index.css
    ├── package.json
    └── tailwind.config.js