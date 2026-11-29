import { useEffect, useState } from "react";
import axios from "axios";
import "./MyReports.css";

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `http://localhost:5000/api/reports/user/${user.id}`
        );

        console.log("My Reports API:", response.data);

        // Backend response:
        // { success: true, reports: [...] }
        setReports(response.data.reports || []);

      } catch (error) {
        console.error("Fetch Reports Error:", error);
        setReports([]);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchReports();
    } else {
      setLoading(false);
    }
  }, [user?.id]);

  return (
    <div className="myreports-page">

      <div className="myreports-container">

        <h1>My Reports 📄</h1>

        <p className="page-description">
          View and track all the reports you have submitted.
        </p>

        {/* Loading */}
        {loading && (
          <div className="loading-message">
            Loading your reports...
          </div>
        )}

        {/* No Reports */}
        {!loading && reports.length === 0 && (
          <div className="no-reports">
            <h3>📭 No Reports Found</h3>
            <p>
              You haven't submitted any reports yet.
            </p>
          </div>
        )}

        {/* Reports */}
        {!loading &&
          reports.length > 0 &&
          reports.map((report) => (
            <div
              className="report-card"
              key={report.id}
            >

              {/* Header */}
              <div className="report-header">

                <h2>
                  Report #{report.id}
                </h2>

                <span className={`status ${report.status?.toLowerCase().replace(" ", "-")}`}>
                  {report.status}
                </span>

              </div>

              {/* Description */}
              <div className="report-section">

                <h4>📝 Description</h4>

                <p>
                  {report.description || "No description available"}
                </p>

              </div>

              {/* Category */}
              <div className="report-section">

                <h4>🏷️ Category</h4>

                <p>
                  {report.category || "Not Available"}
                </p>

              </div>

              {/* District */}
              <div className="report-section">

                <h4>📍 District</h4>

                <p>
                  {report.district || "Not Available"}
                </p>

              </div>

              {/* Location */}
              <div className="report-section">

                <h4>🌍 Location</h4>

                <p>
                  <strong>Latitude:</strong>{" "}
                  {report.latitude || "Not Available"}
                </p>

                <p>
                  <strong>Longitude:</strong>{" "}
                  {report.longitude || "Not Available"}
                </p>

              </div>

              {/* Organization */}
              <div className="report-section">

                <h4>🏢 Support Organization</h4>

                <p>
                  {report.recommended_org_id
                    ? `Organization ID: ${report.recommended_org_id}`
                    : "Not Assigned"}
                </p>

              </div>

              {/* Date */}
              <div className="report-footer">

                <small>
                  📅 Submitted:{" "}
                  {report.created_at
                    ? new Date(
                        report.created_at
                      ).toLocaleString()
                    : "Not Available"}
                </small>

              </div>

            </div>
          ))}

      </div>

    </div>
  );
};

export default MyReports;