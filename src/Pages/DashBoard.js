import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Link to="/employees">Employees</Link>
      <br />
      <Link to="/attendance">Attendance</Link>
    </div>
  );
}

export default Dashboard;