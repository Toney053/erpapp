import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './features/dashboard/Dashboard';
import EmployeeList from './features/employees/EmployeeList';
import ProjectList from './features/projects/ProjectList';
import TaskList from './features/tasks/TaskList';
import TimelogList from './features/timelogs/TimelogList';
import Reports from './features/reports/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/projects" element={<ProjectList />} />
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/timelogs" element={<TimelogList />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
