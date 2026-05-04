from datetime import date
from typing import Optional
from enum import Enum

from pydantic import BaseModel, model_validator


# ── Employee ──────────────────────────────────────────────

class EmployeeBase(BaseModel):
    name: str
    role: str
    salary: float


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    salary: Optional[float] = None


class EmployeeRead(EmployeeBase):
    id: int

    model_config = {"from_attributes": True}


# ── Project ───────────────────────────────────────────────

class ProjectBase(BaseModel):
    name: str
    start_date: date
    end_date: date

    @model_validator(mode="after")
    def check_dates(self):
        if self.start_date >= self.end_date:
            raise ValueError("start_date must be before end_date")
        return self


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None

    @model_validator(mode="after")
    def check_dates(self):
        if self.start_date and self.end_date and self.start_date >= self.end_date:
            raise ValueError("start_date must be before end_date")
        return self


class ProjectRead(ProjectBase):
    id: int

    model_config = {"from_attributes": True}


# ── Task ──────────────────────────────────────────────────

class TaskStatus(str, Enum):
    PENDING = "Pending"
    IN_PROGRESS = "In Progress"
    COMPLETED = "Completed"


class TaskBase(BaseModel):
    project_id: int
    assigned_to: int
    title: str
    status: TaskStatus = TaskStatus.PENDING


class TaskCreate(TaskBase):
    pass


class TaskUpdate(BaseModel):
    project_id: Optional[int] = None
    assigned_to: Optional[int] = None
    title: Optional[str] = None
    status: Optional[TaskStatus] = None


class TaskRead(TaskBase):
    id: int

    model_config = {"from_attributes": True}


# ── Timelog ───────────────────────────────────────────────

class TimelogBase(BaseModel):
    employee_id: int
    task_id: int
    hours: float
    date: date


class TimelogCreate(TimelogBase):
    pass


class TimelogUpdate(BaseModel):
    employee_id: Optional[int] = None
    task_id: Optional[int] = None
    hours: Optional[float] = None
    date: Optional[date] = None


class TimelogRead(TimelogBase):
    id: int

    model_config = {"from_attributes": True}
