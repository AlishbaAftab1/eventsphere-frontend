import { Link } from "react-router-dom";
import {
  CalendarDays,
  Users,
  Megaphone,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="container py-5">

        <div className="mb-5">
          <p className="text-muted mb-1">
            Administration
          </p>

          <h1 className="fw-bold">
            Welcome, {user?.fullName || user?.username}! 👋
          </h1>

          <p className="text-muted">
            Manage events, users, announcements and reports.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6 col-lg-3">
            <Link
              to="/admin/events"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <CalendarDays size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Event Management
                </h5>

                <p className="text-muted">
                  Approve and manage college events.
                </p>

                <span className="fw-semibold">
                  Manage Events <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link
              to="/admin/users"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <Users size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Users
                </h5>

                <p className="text-muted">
                  Manage participants and organizers.
                </p>

                <span className="fw-semibold">
                  Manage Users <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link
              to="/admin/announcements"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <Megaphone size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Announcements
                </h5>

                <p className="text-muted">
                  Send important event announcements.
                </p>

                <span className="fw-semibold">
                  Create Announcement <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link
              to="/admin/reports"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <BarChart3 size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Reports
                </h5>

                <p className="text-muted">
                  View event and attendance reports.
                </p>

                <span className="fw-semibold">
                  View Reports <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;