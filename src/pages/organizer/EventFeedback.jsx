import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MessageSquare,
  Star,
  Users,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const EventFeedback = () => {
  const { eventId } = useParams();

  const [feedback, setFeedback] = useState([]);
  const [summary, setSummary] = useState({
    totalReviews: 0,
    averageRating: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchFeedback = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        `/feedback/event/${eventId}/manage`
      );

      if (response.data.success) {
        setFeedback(
          response.data.feedback || []
        );

        setSummary(
          response.data.summary || {
            totalReviews: 0,
            averageRating: 0,
          }
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load event feedback."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (eventId) {
      fetchFeedback();
    }
  }, [eventId]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <Loader2
          size={40}
          className="spinner-border"
        />

        <p className="text-muted mt-3">
          Loading event feedback...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <Link
        to="/organizer/events"
        className="btn btn-outline-secondary mb-4"
      >
        <ArrowLeft size={17} className="me-2" />
        Back to My Events
      </Link>

      <div className="mb-4">
        <h1 className="fw-bold">
          Event Feedback
        </h1>

        <p className="text-muted">
          Review participant feedback for your event.
        </p>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <Users size={30} className="mb-2" />

              <h2 className="fw-bold">
                {summary.totalReviews}
              </h2>

              <p className="text-muted mb-0">
                Total Reviews
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <Star size={30} className="mb-2" />

              <h2 className="fw-bold">
                {summary.averageRating}/5
              </h2>

              <p className="text-muted mb-0">
                Average Rating
              </p>
            </div>
          </div>
        </div>
      </div>

      {feedback.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body text-center py-5">
            <MessageSquare
              size={50}
              className="text-muted mb-3"
            />

            <h4>No feedback yet</h4>

            <p className="text-muted mb-0">
              Participant feedback will appear here
              after attendees submit their reviews.
            </p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {feedback.map((item) => (
            <div
              className="col-md-6"
              key={item._id}
            >
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="fw-bold mb-1">
                        {item.student?.fullName ||
                          "Participant"}
                      </h5>

                      <p className="small text-muted mb-0">
                        {item.student?.department ||
                          ""}
                      </p>
                    </div>

                    <div>
                      {"★".repeat(
                        item.overallRating || 0
                      )}
                      {"☆".repeat(
                        5 - (item.overallRating || 0)
                      )}
                    </div>
                  </div>

                  <hr />

                  <div className="row g-2 small">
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
                    <div className="bg-light rounded-3 p-3 mt-3">
                      <p className="mb-0">
                        "{item.comment}"
                      </p>
                    </div>
                  )}

                  <div className="small text-muted mt-3">
                    {new Date(
                      item.createdAt
                    ).toLocaleString()}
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

export default EventFeedback;