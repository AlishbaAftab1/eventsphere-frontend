import { useEffect, useState } from "react";
import {
  MessageSquare,
  Star,
  Eye,
  EyeOff,
  Trash2,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const FeedbackManagement = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] =
    useState(null);

  const fetchFeedback = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "/admin/feedback"
      );

      if (response.data.success) {
        setFeedback(response.data.feedback || []);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load feedback."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleModerate = async (
    feedbackId,
    status
  ) => {
    try {
      setProcessingId(feedbackId);

      const response = await api.patch(
        `/feedback/${feedbackId}/moderate`,
        {
          status,
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        fetchFeedback();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update feedback."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleDelete = async (feedbackId) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this feedback?"
    );

    if (!confirmed) return;

    try {
      setProcessingId(feedbackId);

      const response = await api.delete(
        `/feedback/${feedbackId}`
      );

      if (response.data.success) {
        toast.success(
          "Feedback deleted successfully."
        );

        fetchFeedback();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete feedback."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const renderStars = (rating) => {
    return (
      <div className="d-flex align-items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            fill={
              star <= Number(rating)
                ? "currentColor"
                : "none"
            }
          />
        ))}

        <span className="small ms-1">
          {rating || 0}/5
        </span>
      </div>
    );
  };

  const getStatusBadge = (status) => {
    if (status === "approved") {
      return "bg-success";
    }

    if (status === "hidden") {
      return "bg-secondary";
    }

    return "bg-warning text-dark";
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <Loader2
          size={40}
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
      <div className="mb-4">
        <h1 className="fw-bold">
          Feedback Management
        </h1>

        <p className="text-muted">
          Review and moderate participant feedback.
        </p>
      </div>

      {feedback.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body text-center py-5">
            <MessageSquare
              size={50}
              className="text-muted mb-3"
            />

            <h4>No feedback found</h4>

            <p className="text-muted mb-0">
              There are no feedback records available.
            </p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {feedback.map((item) => (
            <div
              className="col-lg-6"
              key={item._id}
            >
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start gap-3">
                    <div>
                      <h5 className="fw-bold mb-1">
                        {item.event?.title ||
                          "Unknown Event"}
                      </h5>

                      <small className="text-muted">
                        {item.event?.category || ""}
                      </small>
                    </div>

                    <span
                      className={`badge ${getStatusBadge(
                        item.status
                      )}`}
                    >
                      {item.status || "pending"}
                    </span>
                  </div>

                  <hr />

                  <div className="mb-3">
                    <strong>
                      {item.student?.fullName ||
                        "Unknown Student"}
                    </strong>

                    <div className="small text-muted">
                      {item.student?.email || ""}
                    </div>

                    <div className="small text-muted">
                      {item.student?.department || ""}
                      {item.student?.enrollmentNo
                        ? ` • ${item.student.enrollmentNo}`
                        : ""}
                    </div>
                  </div>

                  <div className="mb-3">
                    {renderStars(
                      item.overallRating
                    )}
                  </div>

                  <div className="row g-2 small mb-3">
                    <div className="col-6">
                      Venue:{" "}
                      <strong>
                        {item.venueRating}/5
                      </strong>
                    </div>

                    <div className="col-6">
                      Coordination:{" "}
                      <strong>
                        {item.coordinationRating}/5
                      </strong>
                    </div>

                    <div className="col-6">
                      Technical:{" "}
                      <strong>
                        {item.technicalRating}/5
                      </strong>
                    </div>

                    <div className="col-6">
                      Hospitality:{" "}
                      <strong>
                        {item.hospitalityRating}/5
                      </strong>
                    </div>
                  </div>

                  {item.comment && (
                    <div className="bg-light rounded-3 p-3 mb-3">
                      <p className="mb-0">
                        "{item.comment}"
                      </p>
                    </div>
                  )}

                  <div className="d-flex gap-2 flex-wrap">
                    {item.status !== "approved" && (
                      <button
                        type="button"
                        className="btn btn-success btn-sm"
                        disabled={
                          processingId === item._id
                        }
                        onClick={() =>
                          handleModerate(
                            item._id,
                            "approved"
                          )
                        }
                      >
                        <Eye
                          size={15}
                          className="me-1"
                        />
                        Approve
                      </button>
                    )}

                    {item.status !== "hidden" && (
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        disabled={
                          processingId === item._id
                        }
                        onClick={() =>
                          handleModerate(
                            item._id,
                            "hidden"
                          )
                        }
                      >
                        <EyeOff
                          size={15}
                          className="me-1"
                        />
                        Hide
                      </button>
                    )}

                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      disabled={
                        processingId === item._id
                      }
                      onClick={() =>
                        handleDelete(item._id)
                      }
                    >
                      {processingId === item._id ? (
                        <Loader2
                          size={15}
                          className="spinner-border"
                        />
                      ) : (
                        <>
                          <Trash2
                            size={15}
                            className="me-1"
                          />
                          Delete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackManagement;