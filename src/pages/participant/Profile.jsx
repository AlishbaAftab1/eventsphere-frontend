import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Save,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";
import useAuth from "../../hooks/useAuth";

const Profile = () => {
  const { user, login } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    username: "",
    department: "",
    enrollmentNo: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await api.get("/profile");

        if (response.data.success) {
          const profile = response.data.user || response.data.profile;

          setFormData({
            fullName: profile?.fullName || "",
            email: profile?.email || "",
            mobile: profile?.mobile || "",
            username: profile?.username || "",
            department: profile?.department || "",
            enrollmentNo:
              profile?.enrollmentNo || "",
          });
        }
      } catch (error) {
        if (user) {
          setFormData({
            fullName: user.fullName || "",
            email: user.email || "",
            mobile: user.mobile || "",
            username: user.username || "",
            department: user.department || "",
            enrollmentNo:
              user.enrollmentNo || "",
          });
        }

        toast.error(
          error.response?.data?.message ||
            "Failed to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      toast.error("Full name is required.");
      return;
    }

    if (!formData.mobile.trim()) {
      toast.error("Mobile number is required.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(
        "/profile",
        formData
      );

      if (response.data.success) {
        const updatedUser =
          response.data.user ||
          response.data.profile;

        if (updatedUser) {
          const token =
            localStorage.getItem(
              "eventSphereToken"
            );

          login(updatedUser, token);
        }

        toast.success(
          "Profile updated successfully."
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <Loader2
          size={40}
          className="spinner-border"
        />

        <p className="text-muted mt-3">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold">
          My Profile
        </h1>

        <p className="text-muted">
          Manage your EventSphere account information.
        </p>
      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="rounded-circle bg-dark text-white p-3">
              <User size={28} />
            </div>

            <div>
              <h4 className="fw-bold mb-1">
                {formData.fullName}
              </h4>

              <p className="text-muted mb-0">
                Participant
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Full Name
                </label>

                <div className="input-group">
                  <span className="input-group-text">
                    <User size={18} />
                  </span>

                  <input
                    type="text"
                    name="fullName"
                    className="form-control"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Email
                </label>

                <div className="input-group">
                  <span className="input-group-text">
                    <Mail size={18} />
                  </span>

                  <input
                    type="email"
                    className="form-control"
                    value={formData.email}
                    disabled
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Username
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={formData.username}
                  disabled
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Mobile
                </label>

                <div className="input-group">
                  <span className="input-group-text">
                    <Phone size={18} />
                  </span>

                  <input
                    type="text"
                    name="mobile"
                    className="form-control"
                    value={formData.mobile}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Department
                </label>

                <div className="input-group">
                  <span className="input-group-text">
                    <GraduationCap size={18} />
                  </span>

                  <input
                    type="text"
                    name="department"
                    className="form-control"
                    value={formData.department}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Enrollment Number
                </label>

                <input
                  type="text"
                  name="enrollmentNo"
                  className="form-control"
                  value={formData.enrollmentNo}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-dark mt-4 px-4"
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={17} className="me-2" />
                  Save Changes
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;