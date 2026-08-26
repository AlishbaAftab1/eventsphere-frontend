import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Eye, EyeOff, LogIn } from "lucide-react";

import authService from "../../services/authService";
import useAuth from "../../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    emailOrUsername: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.emailOrUsername.trim()) {
      toast.error("Please enter your email or username.");
      return;
    }

    if (!formData.password) {
      toast.error("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      const data = await authService.login({
        emailOrUsername: formData.emailOrUsername.trim(),
        password: formData.password,
      });

      if (!data.success) {
        toast.error(data.message || "Login failed.");
        return;
      }

      const { token, user } = data;

      login(user, token);

      toast.success("Login successful!");

      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (user.role === "organizer") {
        navigate("/organizer/dashboard");
      } else {
        navigate("/participant/dashboard");
      }
    } catch (error) {
      console.error("LOGIN ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow border-0 rounded-4">
              <div className="card-body p-4 p-md-5">

                <div className="text-center mb-4">
                  <div className="mb-3">
                    <LogIn size={42} />
                  </div>

                  <h2 className="fw-bold">
                    Welcome Back
                  </h2>

                  <p className="text-muted">
                    Login to your EventSphere account
                  </p>
                </div>

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label
                      htmlFor="emailOrUsername"
                      className="form-label fw-semibold"
                    >
                      Email or Username
                    </label>

                    <input
                      id="emailOrUsername"
                      type="text"
                      name="emailOrUsername"
                      className="form-control form-control-lg"
                      placeholder="Enter email or username"
                      value={formData.emailOrUsername}
                      onChange={handleChange}
                      autoComplete="username"
                    />
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="password"
                      className="form-label fw-semibold"
                    >
                      Password
                    </label>

                    <div className="input-group">
                      <input
                        id="password"
                        type={
                          showPassword ? "text" : "password"
                        }
                        name="password"
                        className="form-control form-control-lg"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="current-password"
                      />

                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          setShowPassword((previous) => !previous)
                        }
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <Link
                      to="/"
                      className="text-decoration-none"
                    >
                      Back to Home
                    </Link>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-dark btn-lg w-100"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        />
                        Logging in...
                      </>
                    ) : (
                      "Login"
                    )}
                  </button>
                </form>

                <div className="text-center mt-4">
                  <p className="mb-0">
                    Don't have an account?{" "}
                    <Link
                      to="/register"
                      className="fw-semibold text-decoration-none"
                    >
                      Register
                    </Link>
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;