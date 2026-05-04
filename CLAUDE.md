---

### `Claude.md`

```markdown
# System Context & Architecture for AI

This file provides context for AI assistants (like Claude) to help you write code, add features, or debug your Simple ERP project.

## 1. Domain Entities & Relationships



### Entities:
* **Employee:**
    * `id` (Integer, Primary Key)
    * `name` (String)
    * `role` (String)
    * `salary` (Float)
* **Project:**
    * `id` (Integer, Primary Key)
    * `name` (String)
    * `start_date` (Date)
    * `end_date` (Date)
* **Task:**
    * `id` (Integer, Primary Key)
    * `project_id` (Integer, Foreign Key to Project)
    * `assigned_to` (Integer, Foreign Key to Employee)
    * `status` (String: Pending, In Progress, Completed)
* **Timelog:**
    * `employee_id` (Integer, Foreign Key to Employee)
    * `task_id` (Integer, Foreign Key to Task)
    * `hours` (Float)
    * `date` (Date)

---

## 2. Core Modules to Implement

### Module 1: Employee Management
* **Requirements:** Full CRUD capabilities for employee data.
* **Key Fields:** Name, Role, Salary.

### Module 2: Project & Task Management
* **Requirements:** Projects have multiple tasks, and tasks are linked to specific employees.
* **Validation:** Start dates must be before end dates.

### Module 3: Timelog
* **Requirements:** Employees log their daily hours spent on specific tasks.

### Module 4: Report Module
* **HR Report:** Aggregates employee salaries, total hours worked, and performance metrics.
* **Project Report:** Tracks project progress, task completion, and total resource hours.