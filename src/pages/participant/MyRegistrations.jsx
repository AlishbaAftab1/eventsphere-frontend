import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  LoaderCircle,
  ArrowLeft,
  QrCode,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../services/api";

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRegistrations = async () => {
    try {
      setLoading(true);

      const response = await api.get("/registrations/my");

      if (response.data.success) {
        setRegistrations(response.data.registrations || []);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load your registrations."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const getStatusBadge = (status) => {
    if (status === "confirmed") {
      return (
        <span className="badge bg-success-subtle text-success px-3 py-2">
          <CheckCircle size={14} className="me-1" />
          Confirmed
        </span>
      );
    }

    if (status === "cancelled") {
      return (
        <span className="badge bg-danger-subtle text-danger px-3 py-2">
          <XCircle size={14} className="me-1" />
          Cancelled
        </span>
      );
    }

    return (
      <span className="badge bg-warning-subtle text-warning-emphasis px-3 py-2">
        {status || "Pending"}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <LoaderCircle
          size={35}
          className="spinner-border"
        />

        <p className="mt-3 text-muted">
          Loading your registrations...
        </p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="container py-5">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <div>
            <p className="text-muted mb-1">
              Participant Area
            </p>

            <h1 className="fw-bold mb-1">
              My Registrations
            </h1>

            <p className="text-muted mb-0">
              Events you have registered for.
            </p>
          </div>

          <Link
            to="/events"
            className="btn btn-dark"
          >
            <ArrowLeft size={17} className="me-1" />
            Browse Events
          </Link>
        </div>

        {/* Empty State */}
        {registrations.length === 0 ? (
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body text-center py-5">

              <CalendarDays
                size={50}
                className="mb-3 text-muted"
              />

              <h4 className="fw-bold">
                No registrations yet
              </h4>

              <p className="text-muted">
                You haven't registered for any event yet.
              </p>

              <Link
                to="/events"
                className="btn btn-dark"
              >
                Explore Events
              </Link>

            </div>
          </div>
        ) : (
          <div className="row g-4">

            {registrations.map((registration) => {
              const event = registration.event;

              const isConfirmed =
                registration.status === "confirmed";

              return (
                <div
                  className="col-md-6 col-lg-4"
                  key={registration._id}
                >
                  <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

                    {/* Event Image */}
                    {event?.bannerImage ? (
                      <img
                        src={event.bannerImage}
                        alt={event.title}
                        className="w-100"
                        style={{
                          height: "180px",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        className="d-flex align-items-center justify-content-center bg-light"
                        style={{
                          height: "180px",
                        }}
                      >
                        <CalendarDays
                          size={50}
                          className="text-muted"
                        />
                      </div>
                    )}

                    <div className="card-body p-4">

                      {/* Title + Status */}
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-3">

                        <h5 className="fw-bold mb-0">
                          {event?.title || "Event"}
                        </h5>

                        {getStatusBadge(
                          registration.status
                        )}

                      </div>

                      {/* Category */}
                      {event?.category && (
                        <span className="badge bg-dark mb-3">
                          {event.category}
                        </span>
                      )}

                      {/* Event Information */}
                      <div className="text-muted small">

                        {event?.venue && (
                          <div className="mb-2">
                            <MapPin
                              size={15}
                              className="me-2"
                            />

                            {event.venue}
                          </div>
                        )}

                        {event?.date && (
                          <div className="mb-2">
                            <CalendarDays
                              size={15}
                              className="me-2"
                            />

                            {new Date(
                              event.date
                            ).toLocaleDateString()}
                          </div>
                        )}

                        {(event?.startTime ||
                          event?.endTime) && (
                          <div className="mb-2">
                            <Clock
                              size={15}
                              className="me-2"
                            />

                            {event.startTime || ""}

                            {event.endTime
                              ? ` - ${event.endTime}`
                              : ""}
                          </div>
                        )}

                      </div>

                      {/* Registration Date */}
                      <div className="mt-3 pt-3 border-top">
                        <small className="text-muted">
                          Registered on{" "}
                          {registration.registeredAt
                            ? new Date(
                                registration.registeredAt
                              ).toLocaleDateString()
                            : "N/A"}
                        </small>
                      </div>

                      {/* Actions */}
                      <div className="mt-3 d-flex gap-2 flex-wrap">

                        {/* View Event */}
                        {event?._id && (
                          <Link
                            to={`/events/${event._id}`}
                            className="btn btn-outline-dark btn-sm"
                          >
                            View Event
                            <ArrowRight
                              size={15}
                              className="ms-1"
                            />
                          </Link>
                        )}

                        {/* Check-In */}
                        {isConfirmed && event?._id && (
                          <Link
                            to={`/participant/events/${event._id}/check-in`}
                            className="btn btn-dark btn-sm"
                          >
                            <QrCode
                              size={15}
                              className="me-1"
                            />
                            Check-In Code
                          </Link>
                        )}

                      </div>

                      {/* Check-In Information */}
                      {isConfirmed && (
                        <div className="alert alert-light border mt-3 mb-0 py-2 small">
                          <QrCode
                            size={15}
                            className="me-1"
                          />

                          Generate your check-in code before
                          attending the event.
                        </div>
                      )}

                    </div>
                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
};

export default MyRegistrations;