from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from ..database import get_db
from .. import models

router = APIRouter(prefix="/reports", tags=["Reports"])


@router.get("/hr")
def hr_report(db: Session = Depends(get_db)):
    """
    HR Report: per-employee salary, total hours logged, task count and completion.
    """
    employees = db.query(models.Employee).all()
    result = []
    for emp in employees:
        total_hours = (
            db.query(func.coalesce(func.sum(models.Timelog.hours), 0))
            .filter(models.Timelog.employee_id == emp.id)
            .scalar()
        )
        task_count = (
            db.query(func.count(models.Task.id))
            .filter(models.Task.assigned_to == emp.id)
            .scalar()
        )
        completed_tasks = (
            db.query(func.count(models.Task.id))
            .filter(models.Task.assigned_to == emp.id, models.Task.status == "Completed")
            .scalar()
        )
        result.append(
            {
                "employee_id": emp.id,
                "name": emp.name,
                "role": emp.role,
                "salary": emp.salary,
                "total_hours": total_hours,
                "task_count": task_count,
                "completed_tasks": completed_tasks,
            }
        )
    total_salary = sum(e.salary for e in employees)
    return {"employees": result, "total_salary": total_salary}


@router.get("/project")
def project_report(db: Session = Depends(get_db)):
    """
    Project Report: per-project task breakdown, completion %, total hours.
    """
    projects = db.query(models.Project).all()
    result = []
    for proj in projects:
        task_count = (
            db.query(func.count(models.Task.id))
            .filter(models.Task.project_id == proj.id)
            .scalar()
        )
        completed = (
            db.query(func.count(models.Task.id))
            .filter(models.Task.project_id == proj.id, models.Task.status == "Completed")
            .scalar()
        )
        total_hours = (
            db.query(func.coalesce(func.sum(models.Timelog.hours), 0))
            .join(models.Task, models.Timelog.task_id == models.Task.id)
            .filter(models.Task.project_id == proj.id)
            .scalar()
        )
        completion_pct = round((completed / task_count * 100), 1) if task_count > 0 else 0
        result.append(
            {
                "project_id": proj.id,
                "name": proj.name,
                "start_date": str(proj.start_date),
                "end_date": str(proj.end_date),
                "task_count": task_count,
                "completed_tasks": completed,
                "completion_pct": completion_pct,
                "total_hours": total_hours,
            }
        )
    return {"projects": result}
