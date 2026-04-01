import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "200px",
      height: "100vh",
      background: "#343a40",
      color: "white",
      padding: "20px"
    }}>
      <h4>EMS</h4>

      <Link to="/dashboard" className="text-white d-block mb-2">Dashboard</Link>
      <Link to="/employees" className="text-white d-block mb-2">Employees</Link>
      <Link to="/attendance" className="text-white d-block mb-2">Attendance</Link>
    </div>
  );
}

export default Sidebar;