from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db
from .. import models, schemas

router = APIRouter(prefix="/timelogs", tags=["Timelogs"])


@router.get("/", response_model=List[schemas.TimelogRead])
def list_timelogs(
    employee_id: int | None = None,
    task_id: int | None = None,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    query = db.query(models.Timelog)
    if employee_id is not None:
        query = query.filter(models.Timelog.employee_id == employee_id)
    if task_id is not None:
        query = query.filter(models.Timelog.task_id == task_id)
    return query.offset(skip).limit(limit).all()


@router.get("/{timelog_id}", response_model=schemas.TimelogRead)
def get_timelog(timelog_id: int, db: Session = Depends(get_db)):
    tl = db.query(models.Timelog).filter(models.Timelog.id == timelog_id).first()
    if not tl:
        raise HTTPException(status_code=404, detail="Timelog not found")
    return tl


@router.post("/", response_model=schemas.TimelogRead, status_code=201)
def create_timelog(payload: schemas.TimelogCreate, db: Session = Depends(get_db)):
    if not db.query(models.Employee).filter(models.Employee.id == payload.employee_id).first():
        raise HTTPException(status_code=404, detail="Employee not found")
    if not db.query(models.Task).filter(models.Task.id == payload.task_id).first():
        raise HTTPException(status_code=404, detail="Task not found")
    tl = models.Timelog(**payload.model_dump())
    db.add(tl)
    db.commit()
    db.refresh(tl)
    return tl


@router.put("/{timelog_id}", response_model=schemas.TimelogRead)
def update_timelog(timelog_id: int, payload: schemas.TimelogUpdate, db: Session = Depends(get_db)):
    tl = db.query(models.Timelog).filter(models.Timelog.id == timelog_id).first()
    if not tl:
        raise HTTPException(status_code=404, detail="Timelog not found")
    update_data = payload.model_dump(exclude_unset=True)
    if "employee_id" in update_data:
        if not db.query(models.Employee).filter(models.Employee.id == update_data["employee_id"]).first():
            raise HTTPException(status_code=404, detail="Employee not found")
    if "task_id" in update_data:
        if not db.query(models.Task).filter(models.Task.id == update_data["task_id"]).first():
            raise HTTPException(status_code=404, detail="Task not found")
    for key, value in update_data.items():
        setattr(tl, key, value)
    db.commit()
    db.refresh(tl)
    return tl


@router.delete("/{timelog_id}", status_code=204)
def delete_timelog(timelog_id: int, db: Session = Depends(get_db)):
    tl = db.query(models.Timelog).filter(models.Timelog.id == timelog_id).first()
    if not tl:
        raise HTTPException(status_code=404, detail="Timelog not found")
    db.delete(tl)
    db.commit()
