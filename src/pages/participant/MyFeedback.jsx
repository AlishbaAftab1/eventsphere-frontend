import { useEffect, useState } from "react";
import {
  MessageSquare,
  Star,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const MyFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedback = async () => {
    try {
      setLoading(true);

      const response = await api.get("/feedback/my");

      if (response.data.success) {
        setFeedback(response.data.feedback || []);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load your feedback."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <Loader2
          size={40}
          className="spinner-border"
        />

        <p className="text-muted mt-3">
          Loading your feedback...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold">
          My Feedback
        </h1>

        <p className="text-muted">
          View feedback you have submitted for events.
        </p>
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
              Your submitted event feedback will appear
              here.
            </p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {feedback.map((item) => (
            <div
              className="col-md-6 col-lg-4"
              key={item._id}
            >
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h5 className="fw-bold">
                    {item.event?.title ||
                      "Event"}
                  </h5>

                  <p className="small text-muted">
                    {item.event?.venue || ""}
                  </p>

                  <div className="mb-3">
                    <span className="fw-semibold me-2">
                      Overall:
                    </span>

                    <span>
                      {"★".repeat(
                        item.overallRating || 0
                      )}
                      {"☆".repeat(
                        5 - (item.overallRating || 0)
                      )}
                    </span>
                  </div>

                  <div className="small mb-2">
                    Venue:{" "}
                    {item.venueRating}/5
                  </div>

                  <div className="small mb-2">
                    Coordination:{" "}
                    {item.coordinationRating}/5
                  </div>

                  <div className="small mb-2">
                    Technical:{" "}
                    {item.technicalRating}/5
                  </div>

                  <div className="small mb-3">
                    Hospitality:{" "}
                    {item.hospitalityRating}/5
                  </div>

                  {item.comment && (
                    <div className="bg-light rounded-3 p-3">
                      <p className="mb-0 small">
                        "{item.comment}"
                      </p>
                    </div>
                  )}

                  <div className="small text-muted mt-3">
                    {new Date(
                      item.createdAt
                    ).toLocaleDateString()}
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

export default MyFeedback;