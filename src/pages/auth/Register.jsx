import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { UserPlus, Eye, EyeOff } from "lucide-react";

import api from "../../services/api";
import useAuth from "../../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    mobile: "",
    department: "",
    enrollmentNo: "",
    password: "",
    confirmPassword: "",
    role: "participant",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.username ||
      !formData.mobile ||
      !formData.department ||
      !formData.enrollmentNo ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      toast.error(
        "Password must be at least 6 characters."
      );
      return;
    }

    try {
      setLoading(true);

      const {
        confirmPassword,
        ...registrationData
      } = formData;

      const response = await api.post(
        "/auth/register",
        registrationData
      );

      if (response.data.success) {
        toast.success(
          response.data.message ||
            "Registration successful!"
        );

        // If backend returns token/user after registration
        if (
          response.data.token &&
          response.data.user
        ) {
          login(
            response.data.user,
            response.data.token
          );

          if (response.data.user.role === "admin") {
            navigate("/admin/dashboard");
          } else if (
            response.data.user.role === "organizer"
          ) {
            navigate("/organizer/dashboard");
          } else {
            navigate("/participant/dashboard");
          }
        } else {
          navigate("/login");
        }
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow border-0 rounded-4">
              <div className="card-body p-4 p-md-5">

                <div className="text-center mb-4">
                  <UserPlus size={42} />

                  <h2 className="fw-bold mt-3">
                    Create Account
                  </h2>

                  <p className="text-muted">
                    Join EventSphere today
                  </p>
                </div>

                <form onSubmit={handleSubmit}>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        name="fullName"
                        className="form-control"
                        placeholder="Enter full name"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Username *
                      </label>

                      <input
                        type="text"
                        name="username"
                        className="form-control"
                        placeholder="Enter username"
                        value={formData.username}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Email *
                      </label>

                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Mobile *
                      </label>

                      <input
                        type="tel"
                        name="mobile"
                        className="form-control"
                        placeholder="03XXXXXXXXX"
                        value={formData.mobile}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Department *
                      </label>

                      <input
                        type="text"
                        name="department"
                        className="form-control"
                        placeholder="e.g. Computer Science"
                        value={formData.department}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Enrollment No. *
                      </label>

                      <input
                        type="text"
                        name="enrollmentNo"
                        className="form-control"
                        placeholder="e.g. CS-2026-001"
                        value={formData.enrollmentNo}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Password *
                      </label>

                      <div className="input-group">
                        <input
                          type={
                            showPassword
                              ? "text"
                              : "password"
                          }
                          name="password"
                          className="form-control"
                          placeholder="Create password"
                          value={formData.password}
                          onChange={handleChange}
                        />

                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            setShowPassword(
                              !showPassword
                            )
                          }
                        >
                          {showPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Confirm Password *
                      </label>

                      <div className="input-group">
                        <input
                          type={
                            showConfirmPassword
                              ? "text"
                              : "password"
                          }
                          name="confirmPassword"
                          className="form-control"
                          placeholder="Confirm password"
                          value={
                            formData.confirmPassword
                          }
                          onChange={handleChange}
                        />

                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={() =>
                            setShowConfirmPassword(
                              !showConfirmPassword
                            )
                          }
                        >
                          {showConfirmPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </button>
                      </div>
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="btn btn-dark btn-lg w-100 mt-3"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        />
                        Creating account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </button>

                </form>

                <div className="text-center mt-4">
                  <p className="mb-0">
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="fw-semibold text-decoration-none"
                    >
                      Login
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

export default Register;