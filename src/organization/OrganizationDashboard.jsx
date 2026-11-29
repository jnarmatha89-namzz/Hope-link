import "./OrganizationDashboard.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  Gift,
  Users,
  CheckCircle,
  User,
  LogOut,
  Bell,
  MapPin,
} from "lucide-react";

const OrganizationDashboard = () => {
  const navigate = useNavigate();

  const [organization, setOrganization] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // GET ORGANIZATION
  // =========================

  useEffect(() => {
    const storedOrganization =
      localStorage.getItem("organization");

    if (!storedOrganization) {
      navigate("/organization-login");
      return;
    }

    try {
      const parsedOrganization =
        JSON.parse(storedOrganization);

      setOrganization(parsedOrganization);
    } catch (error) {
      console.error(
        "Invalid organization data:",
        error
      );

      localStorage.removeItem("organization");
      navigate("/organization-login");
    }
  }, [navigate]);


  // =========================
  // FETCH DISTRICT REPORTS
  // =========================

  useEffect(() => {
    const fetchReports = async () => {
      if (!organization?.district) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);

        console.log(
          "Fetching reports for district:",
          organization.district
        );

        const response = await axios.get(
          `http://localhost:5000/api/organizations/reports/${organization.district}`
        );

        console.log(
          "District Reports:",
          response.data
        );

        // IMPORTANT:
        // Backend returns:
        // {
        //   success: true,
        //   reports: [...]
        // }

        setReports(
          Array.isArray(response.data?.reports)
            ? response.data.reports
            : []
        );

      } catch (error) {
        console.error(
          "Fetch Organization Reports Error:",
          error
        );

        setReports([]);

      } finally {
        setLoading(false);
      }
    };

    fetchReports();

  }, [organization?.district]);


  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    localStorage.removeItem("organization");
    localStorage.removeItem("token");

    navigate("/organization-login");
  };


  // =========================
  // STATUS COUNT
  // =========================

  const totalReports = reports.length;

  const pendingReports = reports.filter(
    (report) =>
      report.status?.toLowerCase() === "pending"
  ).length;

  const inProgressReports = reports.filter(
    (report) =>
      report.status?.toLowerCase() === "in progress"
  ).length;

  const completedReports = reports.filter(
    (report) => {
      const status =
        report.status?.toLowerCase();

      return (
        status === "completed" ||
        status === "rescued"
      );
    }
  ).length;


  return (
    <div className="org-dashboard">

      {/* ================= SIDEBAR ================= */}

      <aside className="org-sidebar">

        <h2>
          Hope<span>Link</span>
        </h2>


        {/* DASHBOARD */}

        <button
          onClick={() =>
            navigate("/organization-dashboard")
          }
        >
          <LayoutDashboard size={20} />

          Dashboard
        </button>


        {/* CITIZEN REPORTS */}

        <button
          onClick={() =>
            navigate("/organization-reports")
          }
        >
          <FileText size={20} />

          Citizen Reports
        </button>


        {/* DONATION REQUESTS */}

        <button
          onClick={() =>
            navigate("/organization-donations")
          }
        >
          <Gift size={20} />

          Donation Requests
        </button>


        {/* VOLUNTEERS */}

        <button
          onClick={() =>
            navigate("/organization-volunteers")
          }
        >
          <Users size={20} />

          Volunteers
        </button>


        {/* COMPLETED CASES */}

        <button
          onClick={() =>
            navigate("/organization-reports")
          }
        >
          <CheckCircle size={20} />

          Completed Cases
        </button>


        {/* PROFILE */}

        <button
          onClick={() =>
            navigate("/organization-profile")
          }
        >
          <User size={20} />

          Profile
        </button>


        {/* LOGOUT */}

        <button
          className="logout"
          onClick={logout}
        >
          <LogOut size={20} />

          Logout
        </button>

      </aside>


      {/* ================= MAIN ================= */}

      <div className="org-main">


        {/* ================= TOP BAR ================= */}

        <header className="org-topbar">

          <div>

            <h1>
              Welcome,{" "}
              {organization?.organization_name ||
                "Organization"}
            </h1>

            <p>
              {organization?.district ||
                "Unknown District"}

              {" • "}

              {organization?.type ||
                "Support Organization"}
            </p>

          </div>


          <div className="org-avatar">

            <Bell />

            <div className="avatar">

              {organization?.organization_name
                ?.charAt(0)
                ?.toUpperCase() || "O"}

            </div>

          </div>

        </header>


        {/* ================= CARDS ================= */}

        <div className="org-cards">


          {/* TOTAL */}

          <div className="card">

            <h3>
              Total Reports
            </h3>

            <h1>
              {totalReports}
            </h1>

          </div>


          {/* PENDING */}

          <div className="card">

            <h3>
              Pending
            </h3>

            <h1>
              {pendingReports}
            </h1>

          </div>


          {/* IN PROGRESS */}

          <div className="card">

            <h3>
              In Progress
            </h3>

            <h1>
              {inProgressReports}
            </h1>

          </div>


          {/* COMPLETED */}

          <div className="card">

            <h3>
              Completed
            </h3>

            <h1>
              {completedReports}
            </h1>

          </div>

        </div>


        {/* ================= REPORTS ================= */}

        <div className="table-box">


          <div className="table-header">

            <div>

              <h2>
                Recent Citizen Reports
              </h2>

              <p>
                Citizen reports from your district
              </p>

            </div>

          </div>


          {/* ================= LOADING ================= */}

          {loading && (

            <div className="loading-message">
              Loading reports...
            </div>

          )}


          {/* ================= NO REPORTS ================= */}

          {!loading &&
            reports.length === 0 && (

              <div className="no-reports">

                <h3>
                  📭 No Reports Found
                </h3>

                <p>
                  No citizen reports found
                  in your district.
                </p>

              </div>

            )}


          {/* ================= REPORT TABLE ================= */}

          {!loading &&
            reports.length > 0 && (

              <table>

                <thead>

                  <tr>

                    <th>
                      Report ID
                    </th>

                    <th>
                      Description
                    </th>

                    <th>
                      Category
                    </th>

                    <th>
                      District
                    </th>

                    <th>
                      Status
                    </th>

                    <th>
                      Date
                    </th>

                    <th>
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {reports.map(
                    (report) => (

                      <tr
                        key={report.id}
                      >

                        {/* ID */}

                        <td>
                          #{report.id}
                        </td>


                        {/* DESCRIPTION */}

                        <td>
                          {report.description ||
                            "-"}
                        </td>


                        {/* CATEGORY */}

                        <td>
                          {report.category ||
                            "-"}
                        </td>


                        {/* DISTRICT */}

                        <td>

                          <span
                            style={{
                              display: "flex",
                              alignItems:
                                "center",
                              gap: "5px",
                            }}
                          >

                            <MapPin
                              size={15}
                            />

                            {report.district ||
                              "Unknown"}

                          </span>

                        </td>


                        {/* STATUS */}

                        <td>

                          <span
                            className={`status ${
                              report.status
                                ?.toLowerCase()
                                .replace(
                                  /\s+/g,
                                  "-"
                                ) ||
                              "pending"
                            }`}
                          >

                            {report.status ||
                              "Pending"}

                          </span>

                        </td>


                        {/* DATE */}

                        <td>

                          {report.created_at
                            ? new Date(
                                report.created_at
                              ).toLocaleDateString()
                            : "-"}

                        </td>


                        {/* ACTION */}

                        <td>

                          <button
                            className="view-btn"
                            onClick={() =>
                              navigate(
                                `/organization-report/${report.id}`
                              )
                            }
                          >
                            View
                          </button>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            )}

        </div>

      </div>

    </div>
  );
};

export default OrganizationDashboard;