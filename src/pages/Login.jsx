import "./Login.css";
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert("✅ Login Successful");

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* Left Side */}
      <div className="login-left">

        <div className="left-content">

          <h1>HopeLink</h1>

          <h2>Welcome Back 👋</h2>

          <p>
            Together, we can bring hope to people in need.
            Login to continue your journey with HopeLink.
          </p>

          <div className="features">

            <div className="feature-card">
              📷 Photo Reporting
            </div>

            <div className="feature-card">
              🎥 Video Reporting
            </div>

            <div className="feature-card">
              🎙 Voice Recording
            </div>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="login-right">

        <div className="login-box">

          <h2>Login</h2>

          <p>Enter your credentials to continue.</p>

          <form onSubmit={handleLogin}>

            <div className="input-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

            </div>

            <div className="input-group">

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

            </div>

            <div className="login-options">

              <label>

                <input type="checkbox" />

                Remember Me

              </label>

              <a href="#">
                Forgot Password?
              </a>

            </div>

            {error && (
              <p
                style={{
                  color: "red",
                  textAlign: "center",
                  marginBottom: "15px",
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <div className="divider">
            OR
          </div>

          <button className="google-btn">
            Continue with Google
          </button>

          <p className="register-link">
            Don't have an account?{" "}
            <Link to="/register">
              <span>Register</span>
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;