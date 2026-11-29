import "./VolunteerDashboard.css";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  User,
  LogOut,
  Bell,
  MapPin,
  CheckCircle,
  Clock,
  HeartHandshake,
} from "lucide-react";

const VolunteerDashboard = () => {

  const navigate = useNavigate();

  const volunteer = JSON.parse(
    localStorage.getItem("volunteer")
  );

  const logout = () => {
    localStorage.removeItem("volunteer");
    navigate("/volunteer-login");
  };

  return (
    <div className="volunteer-dashboard">

      {/* ================= SIDEBAR ================= */}

      <aside className="sidebar">

        <h2>
          Hope<span>Link</span>
        </h2>

        <button className="active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => navigate("/volunteer-reports")}
        >
          <ClipboardList size={20} />
          <span>Nearby Reports</span>
        </button>

        <button
          onClick={() => navigate("/volunteer-profile")}
        >
          <User size={20} />
          <span>Profile</span>
        </button>

        <button
          className="logout"
          onClick={logout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>

      </aside>


      {/* ================= MAIN CONTENT ================= */}

      <main className="main-content">

        {/* TOP BAR */}

        <header className="topbar">

          <div>
            <h1>
              Welcome, {volunteer?.fullname || "Volunteer"} 👋
            </h1>

            <p>
              Ready to help someone today.
            </p>
          </div>

          <div className="top-icons">

            <Bell size={22} />

            <div className="avatar">
              {volunteer?.fullname
                ?.charAt(0)
                ?.toUpperCase() || "V"}
            </div>

          </div>

        </header>


        {/* ================= QUICK STATS ================= */}

        <section className="dashboard-section">

          <div className="section-title">
            <h2>Volunteer Overview</h2>
            <p>Your current volunteer activity</p>
          </div>


          <div className="cards">

            {/* Nearby Reports */}

            <div className="card">

              <div className="card-icon">
                <HeartHandshake size={26} />
              </div>

              <div>
                <span>Nearby Reports</span>
                <h2>0</h2>
              </div>

            </div>


            {/* Accepted Cases */}

            <div className="card">

              <div className="card-icon">
                <Clock size={26} />
              </div>

              <div>
                <span>Accepted Cases</span>
                <h2>0</h2>
              </div>

            </div>


            {/* Completed */}

            <div className="card">

              <div className="card-icon">
                <CheckCircle size={26} />
              </div>

              <div>
                <span>Completed Cases</span>
                <h2>0</h2>
              </div>

            </div>


            {/* Service Area */}

            <div className="card">

              <div className="card-icon">
                <MapPin size={26} />
              </div>

              <div>
                <span>Service Area</span>

                <h2 className="service-area">
                  {volunteer?.district || "-"}
                </h2>

              </div>

            </div>

          </div>

        </section>


        {/* ================= NEARBY REPORTS ================= */}

        <section className="activity">

          <div className="activity-header">

            <div>
              <h2>
                Nearby Emergency Reports
              </h2>

              <p>
                Help people who need immediate assistance
              </p>
            </div>

            <button
              onClick={() =>
                navigate("/volunteer-reports")
              }
            >
              View All Reports
            </button>

          </div>


          {/* NO REPORTS */}

          <div className="no-reports">

            <div className="empty-icon">
              <ClipboardList size={40} />
            </div>

            <h3>
              No Reports Available
            </h3>

            <p>
              Nearby citizen reports will appear here
              when assistance is needed.
            </p>

            <button
              className="browse-btn"
              onClick={() =>
                navigate("/volunteer-reports")
              }
            >
              Browse Reports
            </button>

          </div>

        </section>


        {/* ================= HELP SECTION ================= */}

        <section className="help-card">

          <div className="help-icon">
            <HeartHandshake size={30} />
          </div>

          <div>
            <h3>
              Make a Difference Today
            </h3>

            <p>
              Check nearby reports and help someone
              in your community.
            </p>
          </div>

          <button
            onClick={() =>
              navigate("/volunteer-reports")
            }
          >
            Find Cases
          </button>

        </section>

      </main>

    </div>
  );
};

export default VolunteerDashboard;