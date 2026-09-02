import { Link } from "react-router-dom";
import {
  CalendarDays,
  PlusCircle,
  Users,
  Award,
  ArrowRight,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";

const OrganizerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-page">
      <div className="container py-5">

        <div className="mb-5">
          <p className="text-muted mb-1">
            Organizer Dashboard
          </p>

          <h1 className="fw-bold">
            Welcome, {user?.fullName || user?.username}! 👋
          </h1>

          <p className="text-muted">
            Create and manage events, attendance and certificates.
          </p>
        </div>

        <div className="row g-4">

          {/* My Events */}
          <div className="col-md-6 col-lg-3">
            <Link
              to="/organizer/events"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <CalendarDays size={32} className="mb-3" />

                <h5 className="fw-bold">
                  My Events
                </h5>

                <p className="text-muted">
                  Manage your created events.
                </p>

                <span className="fw-semibold">
                  Manage Events <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          {/* Create Event */}
          <div className="col-md-6 col-lg-3">
            <Link
              to="/organizer/events/create"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <PlusCircle size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Create Event
                </h5>

                <p className="text-muted">
                  Submit a new event for approval.
                </p>

                <span className="fw-semibold">
                  Create Event <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          {/* Attendance */}
          <div className="col-md-6 col-lg-3">
            <Link
              to="/organizer/events"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <Users size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Attendance
                </h5>

                <p className="text-muted">
                  Select an event to monitor participant attendance.
                </p>

                <span className="fw-semibold">
                  Manage Attendance <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

          {/* Certificates */}
          <div className="col-md-6 col-lg-3">
            <Link
              to="/organizer/events"
              className="text-decoration-none"
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 p-4 dashboard-card">
                <Award size={32} className="mb-3" />

                <h5 className="fw-bold">
                  Certificates
                </h5>

                <p className="text-muted">
                  Select an event to issue participation certificates.
                </p>

                <span className="fw-semibold">
                  Manage Certificates <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;