import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  CalendarDays,
  MapPin,
  Clock,
  Users,
  CheckCircle,
  UserPlus,
  LoaderCircle,
} from "lucide-react";

import api from "../../services/api";
import useAuth from "../../hooks/useAuth";

function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState("");

  const fetchEvent = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(`/events/${id}`);

      if (response.data.success) {
        setEvent(response.data.event);
      } else {
        setError("Event not found.");
      }
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Failed to load event."
      );
    } finally {
      setLoading(false);
    }
  };

  const checkRegistration = async () => {
    if (!user || user.role !== "participant") {
      return;
    }

    try {
      const response = await api.get("/registrations/my");

      if (response.data.success) {
        const registrations =
          response.data.registrations || [];

        const alreadyRegistered = registrations.some(
          (registration) =>
            String(
              registration.event?._id ||
                registration.event
            ) === String(id) &&
            registration.status !== "cancelled"
        );

        setRegistered(alreadyRegistered);
      }
    } catch (err) {
      console.error(
        "Registration status check failed:",
        err
      );
    }
  };

  useEffect(() => {
    fetchEvent();
  }, [id]);

  useEffect(() => {
    if (event && user?.role === "participant") {
      checkRegistration();
    }
  }, [event, user, id]);

  const handleRegister = async () => {
    if (!user) {
      toast.info("Please login to register for this event.");
      return;
    }

    if (user.role !== "participant") {
      toast.info(
        "Only participants can register for events."
      );
      return;
    }

    if (registered) {
      toast.info("You are already registered for this event.");
      return;
    }

    if (event.seatsAvailable <= 0) {
      toast.error("This event is full.");
      return;
    }

    try {
      setRegistering(true);

      const response = await api.post("/registrations", {
        eventId: event._id,
      });

      if (response.data.success) {
        toast.success(
          "Event registration successful!"
        );

        setRegistered(true);

        setEvent((previousEvent) => {
          if (!previousEvent) return previousEvent;

          return {
            ...previousEvent,
            seatsAvailable: Math.max(
              0,
              Number(previousEvent.seatsAvailable || 0) - 1
            ),
          };
        });
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to register for this event.";

      if (
        message.toLowerCase().includes("already registered")
      ) {
        setRegistered(true);
      }

      toast.error(message);
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="page-center">
        <div className="loader"></div>
        <p>Loading event...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="page-center">
        <h2>Event Not Found</h2>
        <p>{error}</p>

        <Link
          to="/events"
          className="btn-primary"
        >
          Back to Events
        </Link>
      </div>
    );
  }

  const isParticipant =
    user?.role === "participant";

  const isFull =
    Number(event.seatsAvailable || 0) <= 0;

  const canRegister =
    isParticipant &&
    event.status === "approved" &&
    event.isPublished &&
    !registered &&
    !isFull;

  return (
    <main className="event-details-page">
      <div className="container">

        <Link
          to="/events"
          className="back-link"
        >
          ← Back to Events
        </Link>

        <div className="event-details-card">

          {event.bannerImage ? (
            <img
              src={event.bannerImage}
              alt={event.title}
              className="event-details-image"
            />
          ) : (
            <div className="event-details-placeholder">
              <span>🎓</span>
            </div>
          )}

          <div className="event-details-content">

            <span className="event-category">
              {event.category}
            </span>

            <h1>{event.title}</h1>

            <p className="event-description">
              {event.description}
            </p>

            <div className="event-info-grid">

              <div className="event-info-item">
                <strong>
                  <MapPin size={17} />
                  Venue
                </strong>
                <span>{event.venue}</span>
              </div>

              <div className="event-info-item">
                <strong>
                  <CalendarDays size={17} />
                  Date
                </strong>
                <span>
                  {new Date(
                    event.date
                  ).toLocaleDateString()}
                </span>
              </div>

              <div className="event-info-item">
                <strong>
                  <Clock size={17} />
                  Time
                </strong>
                <span>
                  {event.startTime} -{" "}
                  {event.endTime}
                </span>
              </div>

              <div className="event-info-item">
                <strong>
                  🏫 Department
                </strong>
                <span>
                  {event.department || "All Departments"}
                </span>
              </div>

              <div className="event-info-item">
                <strong>
                  <Users size={17} />
                  Capacity
                </strong>
                <span>
                  {event.capacity} seats
                </span>
              </div>

              <div className="event-info-item">
                <strong>
                  💺 Available
                </strong>
                <span>
                  {event.seatsAvailable} seats
                </span>
              </div>

            </div>

            {event.eligibility && (
              <div className="eligibility-box">
                <h3>Eligibility</h3>
                <p>{event.eligibility}</p>
              </div>
            )}

            <div className="event-actions">

              {/* PARTICIPANT REGISTRATION */}
              {isParticipant && (
                <>
                  {registered ? (
                    <button
                      type="button"
                      className="btn btn-success"
                      disabled
                    >
                      <CheckCircle
                        size={18}
                        className="me-2"
                      />
                      Registered
                    </button>
                  ) : isFull ? (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled
                    >
                      Event Full
                    </button>
                  ) : canRegister ? (
                    <button
                      type="button"
                      className="btn btn-dark"
                      onClick={handleRegister}
                      disabled={registering}
                    >
                      {registering ? (
                        <>
                          <LoaderCircle
                            size={18}
                            className="me-2 spinner-border"
                          />
                          Registering...
                        </>
                      ) : (
                        <>
                          <UserPlus
                            size={18}
                            className="me-2"
                          />
                          Register for Event
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled
                    >
                      Registration Closed
                    </button>
                  )}
                </>
              )}

              {/* NON-LOGGED-IN USER */}
              {!user && (
                <Link
                  to="/login"
                  className="btn btn-dark"
                >
                  Login to Register
                </Link>
              )}

              {/* ORGANIZER / ADMIN */}
              {user &&
                (user.role === "organizer" ||
                  user.role === "admin") && (
                  <span className="text-muted">
                    Event registration is available
                    for participants.
                  </span>
                )}

              {/* CALENDAR */}
              <a
                href={`http://localhost:5000/api/events/${event._id}/calendar`}
                className="btn-primary"
                target="_blank"
                rel="noreferrer"
              >
                📅 Add to Calendar
              </a>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default EventDetails;