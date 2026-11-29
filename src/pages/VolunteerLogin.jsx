import "./VolunteerLogin.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const VolunteerLogin = () => {

  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/volunteer/login",
        loginData
      );

      localStorage.setItem("volunteer", JSON.stringify(res.data.volunteer));

      alert("Login Successful");

      navigate("/volunteer-dashboard");

    } catch (err) {

      alert(err.response?.data?.message || "Login Failed");

    }

  };

  return (

    <div className="volunteer-login">

      <div className="login-card">

        <h1>Volunteer Login</h1>

        <p>
          Login to manage and respond to nearby reports.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={loginData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">

            Login

          </button>

        </form>

        <div className="register-link">

          Don't have an account?

          <Link to="/volunteer-register">

            Register Now

          </Link>

        </div>

      </div>

    </div>

  );

};

export default VolunteerLogin;