from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from .routers import employees, projects, tasks, timelogs, reports

# Create all tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Simple ERP", version="1.0.0")

# CORS – allow the React dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount routers
app.include_router(employees.router)
app.include_router(projects.router)
app.include_router(tasks.router)
app.include_router(timelogs.router)
app.include_router(reports.router)


@app.get("/")
def root():
    return {"message": "Simple ERP API is running"}
