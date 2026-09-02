import { useEffect, useMemo, useState } from "react";
import {
    MessageSquare,
    Star,
    Send,
    Loader2,
    CheckCircle2,
    CalendarDays,
    MapPin,
} from "lucide-react";
import { toast } from "react-toastify";

import attendanceService from "../../services/attendanceService";
import feedbackService from "../../services/feedbackService";

const MyFeedback = () => {
    const [attendance, setAttendance] = useState([]);
    const [feedback, setFeedback] = useState([]);

    const [selectedEventId, setSelectedEventId] =
        useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        overallRating: 0,
        venueRating: 0,
        coordinationRating: 0,
        technicalRating: 0,
        hospitalityRating: 0,
        comment: "",
    });

    const fetchData = async () => {
        try {
            setLoading(true);

            const [attendanceResponse, feedbackResponse] =
                await Promise.all([
                    attendanceService.getMyAttendance(),
                    feedbackService.getMyFeedback(),
                ]);

            if (attendanceResponse.success) {
                setAttendance(
                    attendanceResponse.attendance || []
                );
            }

            if (feedbackResponse.success) {
                setFeedback(
                    feedbackResponse.feedback || []
                );
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load feedback information."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const submittedEventIds = useMemo(() => {
        return new Set(
            feedback.map((item) =>
                String(item.event?._id || item.event)
            )
        );
    }, [feedback]);

    const eligibleEvents = useMemo(() => {
        return attendance.filter((record) => {
            if (!record.attended || !record.event?._id) {
                return false;
            }

            return !submittedEventIds.has(
                String(record.event._id)
            );
        });
    }, [attendance, submittedEventIds]);

    const handleRating = (field, value) => {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedEventId) {
            toast.warning("Please select an event.");
            return;
        }

        const ratingFields = [
            "overallRating",
            "venueRating",
            "coordinationRating",
            "technicalRating",
            "hospitalityRating",
        ];

        const hasInvalidRating = ratingFields.some(
            (field) =>
                !Number.isInteger(Number(formData[field])) ||
                Number(formData[field]) < 1 ||
                Number(formData[field]) > 5
        );

        if (hasInvalidRating) {
            toast.warning(
                "Please provide a rating from 1 to 5 for all categories."
            );
            return;
        }

        try {
            setSubmitting(true);

            const response =
                await feedbackService.submitFeedback({
                    eventId: selectedEventId,
                    overallRating: Number(
                        formData.overallRating
                    ),
                    venueRating: Number(
                        formData.venueRating
                    ),
                    coordinationRating: Number(
                        formData.coordinationRating
                    ),
                    technicalRating: Number(
                        formData.technicalRating
                    ),
                    hospitalityRating: Number(
                        formData.hospitalityRating
                    ),
                    comment: formData.comment.trim(),
                });

            if (response.success) {
                toast.success(
                    response.message ||
                    "Feedback submitted successfully."
                );

                setSelectedEventId("");

                setFormData({
                    overallRating: 0,
                    venueRating: 0,
                    coordinationRating: 0,
                    technicalRating: 0,
                    hospitalityRating: 0,
                    comment: "",
                });

                await fetchData();
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to submit feedback."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const renderStars = (field) => {
        return (
            <div className="d-flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        className="btn p-0 border-0"
                        onClick={() =>
                            handleRating(field, star)
                        }
                        disabled={submitting}
                        aria-label={`${star} star`}
                    >
                        <Star
                            size={25}
                            fill={
                                formData[field] >= star
                                    ? "currentColor"
                                    : "none"
                            }
                            className={
                                formData[field] >= star
                                    ? "text-warning"
                                    : "text-muted"
                            }
                        />
                    </button>
                ))}
            </div>
        );
    };

    const renderRating = (value) => {
        return (
            <div className="d-flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        size={17}
                        fill={
                            value >= star
                                ? "currentColor"
                                : "none"
                        }
                        className={
                            value >= star
                                ? "text-warning"
                                : "text-muted"
                        }
                    />
                ))}
            </div>
        );
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <Loader2
                    size={42}
                    className="spinner-border"
                />

                <p className="text-muted mt-3">
                    Loading feedback...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">
            {/* Header */}
            <div className="mb-4">
                <h1 className="fw-bold mb-1">
                    My Feedback
                </h1>

                <p className="text-muted mb-0">
                    Share your experience and view your submitted
                    feedback.
                </p>
            </div>

            {/* Submit Feedback */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4">
                    <div className="d-flex align-items-center gap-3 mb-4">
                        <div
                            className="d-flex align-items-center justify-content-center rounded-3 bg-dark text-white"
                            style={{
                                width: "48px",
                                height: "48px",
                            }}
                        >
                            <MessageSquare size={24} />
                        </div>

                        <div>
                            <h4 className="fw-bold mb-1">
                                Submit Event Feedback
                            </h4>

                            <p className="text-muted mb-0 small">
                                You can submit feedback only for events
                                you have attended.
                            </p>
                        </div>
                    </div>

                    {eligibleEvents.length === 0 ? (
                        <div className="alert alert-light border mb-0">
                            <CheckCircle2
                                size={18}
                                className="me-2 text-success"
                            />

                            There are no attended events waiting for
                            feedback.
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            {/* Event */}
                            <div className="mb-4">
                                <label className="form-label fw-semibold">
                                    Select Event
                                </label>

                                <select
                                    className="form-select"
                                    value={selectedEventId}
                                    onChange={(e) =>
                                        setSelectedEventId(
                                            e.target.value
                                        )
                                    }
                                    disabled={submitting}
                                    required
                                >
                                    <option value="">
                                        Choose an attended event
                                    </option>

                                    {eligibleEvents.map(
                                        (record) => (
                                            <option
                                                key={
                                                    record._id
                                                }
                                                value={
                                                    record.event._id
                                                }
                                            >
                                                {
                                                    record.event
                                                        .title
                                                }
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>

                            {/* Ratings */}
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">
                                        Overall Rating
                                    </label>

                                    {renderStars(
                                        "overallRating"
                                    )}
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">
                                        Venue Rating
                                    </label>

                                    {renderStars(
                                        "venueRating"
                                    )}
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">
                                        Coordination Rating
                                    </label>

                                    {renderStars(
                                        "coordinationRating"
                                    )}
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">
                                        Technical Rating
                                    </label>

                                    {renderStars(
                                        "technicalRating"
                                    )}
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label fw-semibold">
                                        Hospitality Rating
                                    </label>

                                    {renderStars(
                                        "hospitalityRating"
                                    )}
                                </div>
                            </div>

                            {/* Comment */}
                            <div className="mt-4">
                                <label className="form-label fw-semibold">
                                    Comments
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="4"
                                    placeholder="Share your experience, suggestions, or comments..."
                                    value={
                                        formData.comment
                                    }
                                    onChange={(e) =>
                                        setFormData(
                                            (
                                                previous
                                            ) => ({
                                                ...previous,
                                                comment:
                                                    e
                                                        .target
                                                        .value,
                                            })
                                        )
                                    }
                                    disabled={submitting}
                                />
                            </div>

                            {/* Submit */}
                            <div className="mt-4">
                                <button
                                    type="submit"
                                    className="btn btn-dark"
                                    disabled={submitting}
                                >
                                    {submitting ? (
                                        <>
                                            <Loader2
                                                size={17}
                                                className="spinner-border me-2"
                                            />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <Send
                                                size={17}
                                                className="me-2"
                                            />
                                            Submit Feedback
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {/* Submitted Feedback */}
            <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-0">
                    <div className="p-4 border-bottom">
                        <h4 className="fw-bold mb-1">
                            Submitted Feedback
                        </h4>

                        <p className="text-muted mb-0">
                            Your previous event feedback.
                        </p>
                    </div>

                    {feedback.length === 0 ? (
                        <div className="text-center py-5 px-3">
                            <MessageSquare
                                size={48}
                                className="text-muted mb-3"
                            />

                            <h5>No feedback submitted yet</h5>

                            <p className="text-muted mb-0">
                                Feedback you submit will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="p-4">
                            <div className="row g-4">
                                {feedback.map((item) => (
                                    <div
                                        className="col-lg-6"
                                        key={item._id}
                                    >
                                        <div className="border rounded-4 p-4 h-100">
                                            <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                                                <div>
                                                    <h5 className="fw-bold mb-1">
                                                        {
                                                            item
                                                                .event
                                                                ?.title
                                                        }
                                                    </h5>

                                                    <div className="small text-muted">
                                                        <CalendarDays
                                                            size={
                                                                14
                                                            }
                                                            className="me-1"
                                                        />

                                                        {item
                                                            .event
                                                            ?.date
                                                            ? new Date(
                                                                item
                                                                    .event
                                                                    .date
                                                            ).toLocaleDateString()
                                                            : "—"}
                                                    </div>

                                                    {item
                                                        .event
                                                        ?.venue && (
                                                        <div className="small text-muted mt-1">
                                                            <MapPin
                                                                size={
                                                                    14
                                                                }
                                                                className="me-1"
                                                            />

                                                            {
                                                                item
                                                                    .event
                                                                    .venue
                                                            }
                                                        </div>
                                                    )}
                                                </div>

                                                <span className="badge bg-success">
                                                    Submitted
                                                </span>
                                            </div>

                                            <div className="mb-3">
                                                <small className="text-muted d-block mb-1">
                                                    Overall Rating
                                                </small>

                                                {renderRating(
                                                    item.overallRating
                                                )}
                                            </div>

                                            <div className="row g-2 small mb-3">
                                                <div className="col-6">
                                                    <span className="text-muted">
                                                        Venue
                                                    </span>

                                                    <div>
                                                        {item.venueRating}/5
                                                    </div>
                                                </div>

                                                <div className="col-6">
                                                    <span className="text-muted">
                                                        Coordination
                                                    </span>

                                                    <div>
                                                        {
                                                            item.coordinationRating
                                                        }
                                                        /5
                                                    </div>
                                                </div>

                                                <div className="col-6">
                                                    <span className="text-muted">
                                                        Technical
                                                    </span>

                                                    <div>
                                                        {
                                                            item.technicalRating
                                                        }
                                                        /5
                                                    </div>
                                                </div>

                                                <div className="col-6">
                                                    <span className="text-muted">
                                                        Hospitality
                                                    </span>

                                                    <div>
                                                        {
                                                            item.hospitalityRating
                                                        }
                                                        /5
                                                    </div>
                                                </div>
                                            </div>

                                            {item.comment && (
                                                <div className="bg-light rounded-3 p-3 small">
                                                    <strong>
                                                        Comment:
                                                    </strong>{" "}
                                                    {
                                                        item.comment
                                                    }
                                                </div>
                                            )}

                                            <div className="text-muted small mt-3">
                                                Submitted{" "}
                                                {item.createdAt
                                                    ? new Date(
                                                        item.createdAt
                                                    ).toLocaleString()
                                                    : "—"}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyFeedback;