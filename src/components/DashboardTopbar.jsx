import {
  Bell,
  Search,
  UserCircle,
} from "lucide-react";

const DashboardTopbar = () => {

  const user = JSON.parse(localStorage.getItem("user"));

  return (

    <div className="dashboard-topbar">

      <div>

        <h2>
          Welcome, {user?.fullname} 👋
        </h2>

        <p>
          Have a nice day! Let's help people together.
        </p>

      </div>

      <div className="topbar-right">

        <div className="search-box">

          <Search size={18} />

          <input
            type="text"
            placeholder="Search..."
          />

        </div>

        <button className="icon-btn">
          <Bell size={20} />
        </button>

        <div className="profile-box">

          <UserCircle size={38} />

          <div>

            <h4>{user?.fullname}</h4>

            <span>{user?.role}</span>

          </div>

        </div>

      </div>

    </div>

  );

};

export default DashboardTopbar;