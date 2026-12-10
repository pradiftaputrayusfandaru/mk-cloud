import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import TaskForm from "../components/TaskForm";
import ServerTable from "../components/ServerTable";

function Dashboard() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTaskAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>
      <div className="row">
        <DashboardCard title="Total Server" value="12" color="primary" />
        <DashboardCard title="Running" value="8" color="success" />
        <DashboardCard title="Stopped" value="3" color="danger" />
        <DashboardCard title="Maintenance" value="1" color="warning" />
      </div>

      <TaskForm onTaskAdded={handleTaskAdded} />
      <ServerTable key={refreshKey} />
    </div>
  );
}

export default Dashboard;