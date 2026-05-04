from sqlalchemy import Column, Integer, String, Float, Date, ForeignKey
from sqlalchemy.orm import relationship

from .database import Base


class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    role = Column(String, nullable=False)
    salary = Column(Float, nullable=False)

    tasks = relationship("Task", back_populates="employee")
    timelogs = relationship("Timelog", back_populates="employee")


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)

    tasks = relationship("Task", back_populates="project", cascade="all, delete-orphan")


class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"), nullable=False)
    assigned_to = Column(Integer, ForeignKey("employees.id"), nullable=False)
    title = Column(String, nullable=False)
    status = Column(String, nullable=False, default="Pending")

    project = relationship("Project", back_populates="tasks")
    employee = relationship("Employee", back_populates="tasks")
    timelogs = relationship("Timelog", back_populates="task", cascade="all, delete-orphan")


class Timelog(Base):
    __tablename__ = "timelogs"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    task_id = Column(Integer, ForeignKey("tasks.id"), nullable=False)
    hours = Column(Float, nullable=False)
    date = Column(Date, nullable=False)

    employee = relationship("Employee", back_populates="timelogs")
    task = relationship("Task", back_populates="timelogs")
