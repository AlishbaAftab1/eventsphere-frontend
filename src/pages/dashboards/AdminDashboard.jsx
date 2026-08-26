import {
  ShieldCheck,
  CalendarDays,
  Users,
  Megaphone,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="container py-5">

      <div className="mb-5">
        <span className="badge bg-danger mb-2">
          Administrator
        </span>

        <h1 className="fw-bold">
          Admin Dashboard
        </h1>

        <p className="text-muted">
          Welcome, {user?.fullName || "Administrator"}.
          Manage the complete EventSphere system.
        </p>
      </div>

      <div className="row g-4 mb-5">

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <CalendarDays size={32} className="mb-3" />
              <h5 className="fw-bold">
                Events
              </h5>
              <p className="text-muted">
                Approve and manage events.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <Users size={32} className="mb-3" />
              <h5 className="fw-bold">
                Users
              </h5>
              <p className="text-muted">
                Manage registered users.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <Megaphone size={32} className="mb-3" />
              <h5 className="fw-bold">
                Announcements
              </h5>
              <p className="text-muted">
                Publish important announcements.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <MessageSquare size={32} className="mb-3" />
              <h5 className="fw-bold">
                Feedback
              </h5>
              <p className="text-muted">
                Review participant feedback.
              </p>
            </div>
          </div>
        </div>

      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          <h4 className="fw-bold mb-4">
            Administration
          </h4>

          <div className="row g-3">

            <div className="col-md-6">
              <Link
                to="/admin/events"
                className="btn btn-dark w-100 p-3"
              >
                Manage Events
                <ArrowRight
                  size={18}
                  className="ms-2"
                />
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/admin/users"
                className="btn btn-outline-dark w-100 p-3"
              >
                Manage Users
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/admin/announcements"
                className="btn btn-outline-dark w-100 p-3"
              >
                Announcements
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/admin/feedback"
                className="btn btn-outline-dark w-100 p-3"
              >
                Feedback Management
              </Link>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;