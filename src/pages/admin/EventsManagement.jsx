import { useEffect, useState } from "react";
import {
  CalendarDays,
  Users,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const EventsManagement = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  const fetchEvents = async () => {
    try {
      setLoading(true);

      const response = await api.get("/admin/events");

      if (response.data.success) {
        setEvents(response.data.events || []);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load events."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleApprove = async (eventId) => {
    try {
      setProcessingId(eventId);

      const response = await api.patch(
        `/events/admin/${eventId}/approve`
      );

      if (response.data.success) {
        toast.success("Event approved successfully.");
        fetchEvents();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to approve event."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (eventId) => {
    const reason = window.prompt(
      "Enter rejection reason:"
    );

    if (reason === null) return;

    if (!reason.trim()) {
      toast.error("Rejection reason is required.");
      return;
    }

    try {
      setProcessingId(eventId);

      const response = await api.patch(
        `/events/admin/${eventId}/reject`,
        {
          rejectionReason: reason.trim(),
        }
      );

      if (response.data.success) {
        toast.success("Event rejected.");
        fetchEvents();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to reject event."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "approved":
        return "bg-success";
      case "pending":
        return "bg-warning text-dark";
      case "rejected":
        return "bg-danger";
      case "cancelled":
        return "bg-secondary";
      case "completed":
        return "bg-primary";
      default:
        return "bg-secondary";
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
          Loading events...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold">
          Event Management
        </h1>

        <p className="text-muted">
          Review, approve and manage college events.
        </p>
      </div>

      {events.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body text-center py-5">
            <CalendarDays
              size={50}
              className="text-muted mb-3"
            />

            <h4>No events found</h4>

            <p className="text-muted mb-0">
              There are currently no events to manage.
            </p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {events.map((event) => (
            <div
              className="col-md-6 col-xl-4"
              key={event._id}
            >
              <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                {event.bannerImage ? (
                  <img
                    src={event.bannerImage}
                    alt={event.title}
                    className="w-100"
                    style={{
                      height: "190px",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    className="d-flex align-items-center justify-content-center bg-light"
                    style={{ height: "190px" }}
                  >
                    <CalendarDays
                      size={55}
                      className="text-muted"
                    />
                  </div>
                )}

                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h5 className="fw-bold mb-0">
                      {event.title}
                    </h5>

                    <span
                      className={`badge ${getStatusClass(
                        event.status
                      )}`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <p className="text-muted small">
                    {event.description?.length > 110
                      ? `${event.description.substring(
                          0,
                          110
                        )}...`
                      : event.description}
                  </p>

                  <div className="small text-muted mb-2">
                    <CalendarDays
                      size={15}
                      className="me-2"
                    />
                    {event.date
                      ? new Date(
                          event.date
                        ).toLocaleDateString()
                      : "-"}{" "}
                    • {event.startTime} -{" "}
                    {event.endTime}
                  </div>

                  <div className="small text-muted mb-2">
                    <MapPin
                      size={15}
                      className="me-2"
                    />
                    {event.venue || "-"}
                  </div>

                  <div className="small text-muted mb-2">
                    <Users
                      size={15}
                      className="me-2"
                    />
                    {event.seatsBooked || 0} /{" "}
                    {event.capacity || 0} booked
                  </div>

                  <div className="border-top pt-3 mt-3">
                    <small className="text-muted">
                      Organizer
                    </small>

                    <div className="fw-semibold">
                      {event.organizer?.fullName ||
                        "Unknown Organizer"}
                    </div>

                    <small className="text-muted">
                      {event.organizer?.email || ""}
                    </small>
                  </div>

                  {event.rejectionReason && (
                    <div className="alert alert-danger mt-3 mb-0 py-2">
                      <small>
                        <strong>Reason:</strong>{" "}
                        {event.rejectionReason}
                      </small>
                    </div>
                  )}

                  {event.status === "pending" && (
                    <div className="d-flex gap-2 mt-3">
                      <button
                        type="button"
                        className="btn btn-success btn-sm flex-fill"
                        disabled={
                          processingId === event._id
                        }
                        onClick={() =>
                          handleApprove(event._id)
                        }
                      >
                        {processingId === event._id ? (
                          <Loader2
                            size={15}
                            className="spinner-border me-1"
                          />
                        ) : (
                          <CheckCircle
                            size={15}
                            className="me-1"
                          />
                        )}
                        Approve
                      </button>

                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm flex-fill"
                        disabled={
                          processingId === event._id
                        }
                        onClick={() =>
                          handleReject(event._id)
                        }
                      >
                        <XCircle
                          size={15}
                          className="me-1"
                        />
                        Reject
                      </button>
                    </div>
                  )}

                  {event.status === "approved" && (
                    <div className="alert alert-success mt-3 mb-0 py-2">
                      <small>
                        <CheckCircle
                          size={15}
                          className="me-1"
                        />
                        This event is approved.
                      </small>
                    </div>
                  )}

                  {event.status === "pending" && (
                    <div className="mt-3">
                      <small className="text-warning">
                        <Clock
                          size={15}
                          className="me-1"
                        />
                        Waiting for admin approval.
                      </small>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventsManagement;