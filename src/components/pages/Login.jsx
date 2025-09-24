import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  // Logic for login in...............
  // Create hooks (email, password , loading, error)
  const [email, setEmail] = useState(""); // capture email from user
  const [password, setPassword] = useState(""); // capture password from user
  const [loading, setLoading] = useState(false); // not loading initially
  const [error, setError] = useState(null); // no error initially
  // Hook use navigate
  const navigate = useNavigate();

  // create a function that handles the submission
  // Call the function within your form
  // Asynchronous function => Posting data to the api will take time and we will have to wait for a response.
  async function handlesubmission(e) {
    // handle how login happens
    // Prevent form reload
    e.preventDefault();
    setLoading(true);
    setError(null);
    // take the captured data and send it to the backend
    // Use error handling to capture your errors if they occur try catch

    try {
      const response = await axios.post(
        "https://schoolbackend-kbhx.onrender.com/api/auth/login",
        { email, password }
      );
      // is the data you get when the server responds
      console.log(response.data);

      // store this data safely in our browser for future use (send more requests).
      // We will store user data, token, role, whole user object
      const role = response.data.role; // users role
      const user = response.data.user; // entire response
      const token = response.data.token; // unique ticket for each user (each user uses this to make request to the server)

      // Local storage => Storage for our data for future access and use
      localStorage.setItem("role", role);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (!token) {
        setError("Login failed, Please try again");
        return; // stop execution if no token
      }

      // if someone has a role/token redirect to the respective dashboard
      if (role === "admin") {
        navigate("/admin");
      } else if (role === "student") {
        navigate("/student");
      } else if (role === "teacher") {
        navigate("/teacher");
      } else {
        navigate("/");
      }
    } catch (error) {
      setError("Login failed, Please try again");
      // We need a hook called usenavigate() to redirect
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        background:
          "linear-gradient(135deg, var(--primary2-color) 0%, var(--secondary-color) 100%)",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "420px",
          borderRadius: "20px",
        }}
      >
        <div className="text-center mb-3">
          <i
            className="fas fa-user-graduate fa-3x"
            style={{ color: "var(--secondary-color)" }}
          ></i>
        </div>

        <h3 className="text-center fw-bold mb-1">Welcome Back 👋</h3>
        <p className="text-center text-muted mb-4">
          Sign in to continue to your dashboard
        </p>

        {/* Bind our error in case an error occurs */}
        {/* conditional rendering => based on a condition it will show or hide */}
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handlesubmission}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="email"
              className="form-control rounded-pill px-3"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              className="form-control rounded-pill px-3"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <button
            disabled={loading}
            type="submit"
            className="btn w-100 rounded-pill text-white fw-semibold"
            style={{
              background:
                "linear-gradient(135deg, var(--secondary-color), var(--primary2-color))",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            {loading ? "Logging in....." : "Login"}
          </button>
        </form>

        <div className="d-flex justify-content-between mt-3">
          <a href="#" className="text-decoration-none small">
            Forgot password?
          </a>
          <a href="#" className="text-decoration-none small">
            Create an account
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
