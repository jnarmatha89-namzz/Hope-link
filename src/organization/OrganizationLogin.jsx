import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./OrganizationLogin.css";

const OrganizationLogin = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/organizations/login",
        {
          email: form.email,
          password: form.password
        }
      );

      console.log("Organization Login Response:", res.data);

      // Save organization details
      localStorage.setItem(
        "organization",
        JSON.stringify(res.data.organization)
      );

      // Save JWT token
      localStorage.setItem(
        "token",
        res.data.token
      );

      alert("✅ Organization Login Successful");

      // Go to Organization Dashboard
      navigate("/organization-dashboard");

    } catch (err) {
      console.error("Organization Login Error:", err);

      alert(
        err.response?.data?.message ||
        "❌ Organization Login Failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="org-login">

      <form
        className="org-login-box"
        onSubmit={handleLogin}
      >

        <h2>Support Organization Login</h2>

        <p>
          Login to manage and support reported cases.
        </p>

        <input
          type="email"
          name="email"
          placeholder="Enter Organization Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

    </div>
  );
};

export default OrganizationLogin;