import {
  LayoutDashboard,
  FilePlus,
  ClipboardList,
  Bell,
  User,
  LogOut,
  HeartHandshake,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const DashboardSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="dashboard-sidebar">

      <div className="sidebar-logo">
        <HeartHandshake size={32} />
        <h2>HopeLink</h2>
      </div>

      <div className="sidebar-menu">

        <Link to="/dashboard" className="sidebar-item">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link to="/report" className="sidebar-item">
          <FilePlus size={20} />
          <span>Report Person</span>
        </Link>

        <Link to="/myreports" className="sidebar-item">
          <ClipboardList size={20} />
          <span>My Reports</span>
        </Link>

        <Link to="/notifications" className="sidebar-item">
          <Bell size={20} />
          <span>Notifications</span>
        </Link>

        <Link to="/profile" className="sidebar-item">
          <User size={20} />
          <span>Profile</span>
        </Link>

      </div>

      <button className="logout-btn" onClick={handleLogout}>
        <LogOut size={20} />
        Logout
      </button>

    </div>
  );
};

export default DashboardSidebar;