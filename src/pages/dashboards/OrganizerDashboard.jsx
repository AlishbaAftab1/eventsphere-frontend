import {
  CalendarPlus,
  Users,
  ClipboardCheck,
  Award,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const OrganizerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="container py-5">

      <div className="mb-5">
        <span className="badge bg-success mb-2">
          Organizer
        </span>

        <h1 className="fw-bold">
          Organizer Dashboard
        </h1>

        <p className="text-muted">
          Welcome, {user?.fullName || "Organizer"}.
          Manage your events and participants.
        </p>
      </div>

      <div className="row g-4 mb-5">

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <CalendarPlus size={32} className="mb-3" />
              <h5 className="fw-bold">
                Create Event
              </h5>
              <p className="text-muted">
                Create and submit events.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <Users size={32} className="mb-3" />
              <h5 className="fw-bold">
                Participants
              </h5>
              <p className="text-muted">
                View registered participants.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <ClipboardCheck size={32} className="mb-3" />
              <h5 className="fw-bold">
                Attendance
              </h5>
              <p className="text-muted">
                Manage event attendance.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <Award size={32} className="mb-3" />
              <h5 className="fw-bold">
                Certificates
              </h5>
              <p className="text-muted">
                Issue participant certificates.
              </p>
            </div>
          </div>
        </div>

      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">

          <h4 className="fw-bold mb-4">
            Organizer Actions
          </h4>

          <div className="row g-3">

            <div className="col-md-6">
              <Link
                to="/organizer/events/create"
                className="btn btn-dark w-100 p-3"
              >
                Create New Event
                <ArrowRight
                  size={18}
                  className="ms-2"
                />
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/organizer/events"
                className="btn btn-outline-dark w-100 p-3"
              >
                My Events
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/organizer/attendance"
                className="btn btn-outline-dark w-100 p-3"
              >
                Attendance Reports
              </Link>
            </div>

            <div className="col-md-6">
              <Link
                to="/organizer/certificates"
                className="btn btn-outline-dark w-100 p-3"
              >
                Manage Certificates
              </Link>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};

export default OrganizerDashboard;