import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    MapPin,
    Users,
    Plus,
    Eye,
    Pencil,
    XCircle,
    Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const MyEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchEvents = async () => {
        try {
            setLoading(true);

            const response = await api.get("/events/organizer/my-events");

            if (response.data.success) {
                setEvents(response.data.events || []);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load your events."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleCancel = async (eventId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this event?"
        );

        if (!confirmed) return;

        try {
            const response = await api.patch(
                `/events/${eventId}/cancel`,
                {
                    cancellationReason: "Cancelled by organizer.",
                }
            );

            if (response.data.success) {
                toast.success("Event cancelled successfully.");
                fetchEvents();
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to cancel event."
            );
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
                <p className="mt-3 text-muted">
                    Loading your events...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                <div>
                    <h1 className="fw-bold mb-1">
                        My Events
                    </h1>

                    <p className="text-muted mb-0">
                        Manage the events you have created.
                    </p>
                </div>

                <Link
                    to="/organizer/events/create"
                    className="btn btn-dark d-flex align-items-center gap-2"
                >
                    <Plus size={18} />
                    Create Event
                </Link>
            </div>

            {events.length === 0 ? (
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body text-center py-5">
                        <CalendarDays
                            size={50}
                            className="mb-3 text-muted"
                        />

                        <h4>No events yet</h4>

                        <p className="text-muted">
                            You have not created any events yet.
                        </p>

                        <Link
                            to="/organizer/events/create"
                            className="btn btn-dark"
                        >
                            Create Your First Event
                        </Link>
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

                                    <p className="text-muted small mb-3">
                                        {event.description?.length > 100
                                            ? `${event.description.substring(
                                                0,
                                                100
                                            )}...`
                                            : event.description}
                                    </p>

                                    <div className="small text-muted mb-2">
                                        <CalendarDays
                                            size={16}
                                            className="me-2"
                                        />
                                        {new Date(
                                            event.date
                                        ).toLocaleDateString()}{" "}
                                        • {event.startTime} -{" "}
                                        {event.endTime}
                                    </div>

                                    <div className="small text-muted mb-2">
                                        <MapPin
                                            size={16}
                                            className="me-2"
                                        />
                                        {event.venue}
                                    </div>

                                    <div className="small text-muted mb-3">
                                        <Users
                                            size={16}
                                            className="me-2"
                                        />
                                        {event.seatsBooked || 0} /{" "}
                                        {event.capacity} seats booked
                                    </div>

                                    <div className="d-flex gap-2 flex-wrap">
                                        <Link
                                            to={`/events/${event._id}`}
                                            className="btn btn-outline-dark btn-sm"
                                        >
                                            <Eye size={15} className="me-1" />
                                            View
                                        </Link>

                                        <Link
                                            to={`/organizer/events/${event._id}/edit`}
                                            className="btn btn-outline-primary btn-sm"
                                        >
                                            <Pencil
                                                size={15}
                                                className="me-1"
                                            />
                                            Edit
                                        </Link>

                                        {event.status !== "cancelled" &&
                                            event.status !== "completed" && (
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-danger btn-sm"
                                                    onClick={() =>
                                                        handleCancel(event._id)
                                                    }
                                                >
                                                    <XCircle
                                                        size={15}
                                                        className="me-1"
                                                    />
                                                    Cancel
                                                </button>
                                            )}
                                    </div>

                                    {event.status === "approved" &&
                                        event.isPublished && (
                                            <div className="mt-3 d-flex gap-2">
                                                <Link
                                                    to={`/organizer/events/${event._id}/attendance`}
                                                    className="btn btn-dark btn-sm flex-fill"
                                                >
                                                    Manage Attendance
                                                </Link>

                                                <Link
                                                    to={`/organizer/events/${event._id}/certificates`}
                                                    className="btn btn-outline-dark btn-sm flex-fill"
                                                >
                                                    Certificates
                                                </Link>
                                                <Link
                                                    to={`/organizer/events/${event._id}/feedback`}
                                                    className="btn btn-outline-primary btn-sm flex-fill"
                                                >
                                                    Feedback
                                                </Link>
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

export default MyEvents;