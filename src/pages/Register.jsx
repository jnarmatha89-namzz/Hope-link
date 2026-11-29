import "./Register.css";
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Citizen");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          fullname,
          email,
          phone,
          password,
          role,
        }
      );

      setMessage(response.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.message || "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* Left Side */}

      <div className="register-left">

        <div className="overlay"></div>

        <div className="left-content">

          <h1>HopeLink</h1>

          <h2>Create Your Account 🚀</h2>

          <p>
            Join HopeLink and help connect homeless people
            with NGOs and Government shelters.
          </p>

          <div className="features">

            <div className="feature-card">
              📷 Report with Photo
            </div>

            <div className="feature-card">
              🎥 Upload Video
            </div>

            <div className="feature-card">
              🎙 Voice Reporting
            </div>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="register-right">

        <div className="register-box">

          <h2>Create Account</h2>

          <p>Fill your details below.</p>

          <form onSubmit={handleRegister}>

            <div className="input-group">

              <label>Full Name</label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                required
              />

            </div>

            <div className="input-group">

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            <div className="input-group">

              <label>Phone Number</label>

              <input
                type="text"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

            </div>

            <div className="input-group">

              <label>Password</label>

              <input
                type="password"
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

            </div>

            <div className="input-group">

              <label>Select Role</label>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option>Citizen</option>
                <option>NGO</option>
                <option>Government</option>
              </select>

            </div>

            {message && (
              <p
                style={{
                  color: "green",
                  textAlign: "center",
                  marginBottom: "10px",
                }}
              >
                {message}
              </p>
            )}

            {error && (
              <p
                style={{
                  color: "red",
                  textAlign: "center",
                  marginBottom: "10px",
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="register-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Register"}
            </button>

          </form>

          <p className="login-link">

            Already have an account?

            <Link to="/login">
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
};

export default Register;