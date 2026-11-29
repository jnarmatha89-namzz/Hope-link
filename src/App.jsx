import { BrowserRouter, Routes, Route } from "react-router-dom";

// =========================
// Citizen Pages
// =========================
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./dashboard/Dashboard";
import ReportPerson from "./dashboard/ReportPerson";
import MyReports from "./dashboard/MyReports";
import Profile from "./dashboard/Profile";

// =========================
// Volunteer Pages
// =========================
import VolunteerRegister from "./pages/VolunteerRegister";
import VolunteerLogin from "./pages/VolunteerLogin";
import VolunteerDashboard from "./volunteer/VolunteerDashboard";
import VolunteerProfile from "./volunteer/VolunteerProfile";

// =========================
// Donation Pages
// =========================
import Donation from "./pages/Donation/Donation";
import DonationHome from "./pages/Donation/DonationHome";
import DonationForm from "./pages/Donation/DonationForm";
import OrganizationSuggestion from "./pages/Donation/OrganizationSuggestion";
import DonationConfirmation from "./pages/Donation/DonationConfirmation";
import DonationSuccess from "./pages/Donation/DonationSuccess";

// =========================
// Organization Pages
// =========================
import OrganizationLogin from "./organization/OrganizationLogin";
import OrganizationDashboard from "./organization/OrganizationDashboard";
import OrganizationReports from "./organization/OrganizationReports";
import OrganizationDonations from "./organization/OrganizationDonations";
import OrganizationVolunteers from "./organization/OrganizationVolunteers";
import OrganizationProfile from "./organization/OrganizationProfile";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* =========================
            HOME
        ========================= */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* =========================
            CITIZEN
        ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/report"
          element={<ReportPerson />}
        />

        <Route
          path="/myreports"
          element={<MyReports />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />


        {/* =========================
            VOLUNTEER
        ========================= */}

        <Route
          path="/volunteer-register"
          element={<VolunteerRegister />}
        />

        <Route
          path="/volunteer-login"
          element={<VolunteerLogin />}
        />

        <Route
          path="/volunteer-dashboard"
          element={<VolunteerDashboard />}
        />

        {/* Volunteer Profile */}
        <Route
          path="/volunteer-profile"
          element={<VolunteerProfile />}
        />


        {/* =========================
            DONATION
        ========================= */}

        <Route
          path="/donation"
          element={<Donation />}
        />

        <Route
          path="/volunteer-home"
          element={<DonationHome />}
        />

        <Route
          path="/donation-form"
          element={<DonationForm />}
        />

        <Route
          path="/organization-suggestion"
          element={<OrganizationSuggestion />}
        />

        <Route
          path="/confirm-donation"
          element={<DonationConfirmation />}
        />

        <Route
          path="/donation-confirmation"
          element={<DonationConfirmation />}
        />

        <Route
          path="/donation-success"
          element={<DonationSuccess />}
        />


        {/* =========================
            ORGANIZATION
        ========================= */}

        <Route
          path="/organization-login"
          element={<OrganizationLogin />}
        />

        <Route
          path="/organization-dashboard"
          element={<OrganizationDashboard />}
        />

        <Route
          path="/organization-reports"
          element={<OrganizationReports />}
        />

        <Route
          path="/organization-donations"
          element={<OrganizationDonations />}
        />

        <Route
          path="/organization-volunteers"
          element={<OrganizationVolunteers />}
        />

        <Route
          path="/organization-profile"
          element={<OrganizationProfile />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;