import {
  CalendarDays,
  ClipboardCheck,
  Award,
  Bell,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const ParticipantDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="container py-5">

      {/* Welcome */}
      <div className="mb-5">
        <span className="badge bg-primary mb-2">
          Participant
        </span>

        <h1 className="fw-bold">
          Welcome, {user?.fullName || "Participant"} 👋
        </h1>

        <p className="text-muted">
          Discover events, manage registrations and
          track your participation.
        </p>
      </div>

      {/* Stats */}
      <div className="row g-4 mb-5">

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 rounded-4">
            <div className="card-body p-4">
              <CalendarDays size={32} className="mb-3" />
              <h3 className="fw-bold">Events</h3>
              <p className="text-muted mb-0">
                Explore upcoming events
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 rounded-4">
            <div className="card-body p-4">
              <ClipboardCheck size={32} className="mb-3" />
              <h3 className="fw-bold">Registrations</h3>
              <p className="text-muted mb-0">
                Manage your event registrations
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 rounded-4">
            <div className="card-body p-4">
              <Award size={32} className="mb-3" />
              <h3 className="fw-bold">Certificates</h3>
              <p className="text-muted mb-0">
                View your certificates
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100 rounded-4">
            <div className="card-body p-4">
              <Bell size={32} className="mb-3" />
              <h3 className="fw-bold">Notifications</h3>
              <p className="text-muted mb-0">
                Stay updated
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          <h4 className="fw-bold mb-4">
            Quick Actions
          </h4>

          <div className="row g-3">

            <div className="col-md-6">
              <Link
                to="/events"
                className="btn btn-dark w-100 p-3"
              >
                Browse Events
                <ArrowRight
                  size={18}
                  className="ms-2"
                />
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/participant/registrations"
                className="btn btn-outline-dark w-100 p-3"
              >
                My Registrations
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/participant/certificates"
                className="btn btn-outline-dark w-100 p-3"
              >
                My Certificates
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/participant/notifications"
                className="btn btn-outline-dark w-100 p-3"
              >
                Notifications
              </Link>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};

export default ParticipantDashboard;