import { Link } from "react-router-dom";
import {
  CalendarDays,
  ClipboardList,
  Bell,
  Award,
  ArrowRight,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";

const ParticipantDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="container py-5">

        <div className="mb-5">
          <p className="text-muted mb-1">
            Participant Dashboard
          </p>

          <h1 className="fw-bold">
            Welcome, {user?.fullName || user?.username}! 👋
          </h1>

          <p className="text-muted">
            Discover events, manage your registrations and
            view your certificates.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6 col-lg-3">
            <Link
              to="/events"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <CalendarDays size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Browse Events
                </h5>

                <p className="text-muted">
                  Explore upcoming college events.
                </p>

                <span className="fw-semibold">
                  View Events <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link
              to="/participant/registrations"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <ClipboardList size={32} className="mb-3" />

                <h5 className="fw-bold">
                  My Registrations
                </h5>

                <p className="text-muted">
                  View your registered events.
                </p>

                <span className="fw-semibold">
                  View Registrations <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link
              to="/participant/notifications"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <Bell size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Notifications
                </h5>

                <p className="text-muted">
                  Stay updated with announcements.
                </p>

                <span className="fw-semibold">
                  View Notifications <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          <div className="col-md-6 col-lg-3">
            <Link
              to="/participant/certificates"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <Award size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Certificates
                </h5>

                <p className="text-muted">
                  Access your earned certificates.
                </p>

                <span className="fw-semibold">
                  View Certificates <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ParticipantDashboard;