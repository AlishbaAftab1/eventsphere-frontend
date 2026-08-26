import { useEffect, useState } from "react";
import {
  Megaphone,
  Plus,
  Trash2,
  Loader2,
  X,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    message: "",
    audience: "all",
    event: "",
  });

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);

      const response = await api.get("/announcements");

      if (response.data.success) {
        setAnnouncements(
          response.data.announcements || []
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load announcements."
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await api.get("/events");

      if (response.data.success) {
        setEvents(response.data.events || []);
      }
    } catch (error) {
      console.error("Failed to load events:", error);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
    fetchEvents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      message: "",
      audience: "all",
      event: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Announcement title is required.");
      return;
    }

    if (!formData.message.trim()) {
      toast.error("Announcement message is required.");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        title: formData.title.trim(),
        message: formData.message.trim(),
        audience: formData.audience,
        event: formData.event || null,
      };

      const response = await api.post(
        "/announcements",
        payload
      );

      if (response.data.success) {
        toast.success(
          "Announcement created successfully."
        );

        resetForm();
        setShowForm(false);

        await fetchAnnouncements();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create announcement."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this announcement?"
    );

    if (!confirmed) return;

    try {
      const response = await api.delete(
        `/announcements/${id}`
      );

      if (response.data.success) {
        toast.success(
          "Announcement removed successfully."
        );

        await fetchAnnouncements();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to remove announcement."
      );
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
          Loading announcements...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 className="fw-bold mb-1">
            Announcements
          </h1>

          <p className="text-muted mb-0">
            Create and manage announcements for
            EventSphere users.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-dark d-flex align-items-center gap-2"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          New Announcement
        </button>
      </div>

      {showForm && (
        <div className="card border-0 shadow-sm rounded-4 mb-4">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">
                Create Announcement
              </h4>

              <button
                type="button"
                className="btn btn-light"
                onClick={() => {
                  resetForm();
                  setShowForm(false);
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Title
                </label>

                <input
                  type="text"
                  name="title"
                  className="form-control form-control-lg"
                  placeholder="Enter announcement title"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={150}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Message
                </label>

                <textarea
                  name="message"
                  className="form-control"
                  rows="5"
                  placeholder="Write announcement message..."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={1000}
                />
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Audience
                  </label>

                  <select
                    name="audience"
                    className="form-select form-select-lg"
                    value={formData.audience}
                    onChange={handleChange}
                  >
                    <option value="all">
                      Everyone
                    </option>

                    <option value="participants">
                      Participants
                    </option>

                    <option value="organizers">
                      Organizers
                    </option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">
                    Related Event
                  </label>

                  <select
                    name="event"
                    className="form-select form-select-lg"
                    value={formData.event}
                    onChange={handleChange}
                  >
                    <option value="">
                      No specific event
                    </option>

                    {events.map((event) => (
                      <option
                        key={event._id}
                        value={event._id}
                      >
                        {event.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="d-flex gap-2 mt-4">
                <button
                  type="submit"
                  className="btn btn-dark px-4"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Megaphone
                        size={17}
                        className="me-2"
                      />
                      Create Announcement
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary px-4"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {announcements.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body text-center py-5">
            <Megaphone
              size={50}
              className="text-muted mb-3"
            />

            <h4>No announcements yet</h4>

            <p className="text-muted mb-0">
              Create your first announcement to notify
              EventSphere users.
            </p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {announcements.map((announcement) => (
            <div
              className="col-md-6 col-xl-4"
              key={announcement._id}
            >
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <Megaphone size={22} />

                      <span className="badge bg-dark">
                        {announcement.audience}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() =>
                        handleDelete(
                          announcement._id
                        )
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <h5 className="fw-bold">
                    {announcement.title}
                  </h5>

                  <p className="text-muted">
                    {announcement.message}
                  </p>

                  {announcement.event && (
                    <div className="small text-muted mb-2">
                      <strong>Event:</strong>{" "}
                      {announcement.event.title}
                    </div>
                  )}

                  <div className="small text-muted">
                    {new Date(
                      announcement.createdAt
                    ).toLocaleString()}
                  </div>

                  {announcement.createdBy && (
                    <div className="small text-muted mt-1">
                      By:{" "}
                      {announcement.createdBy.fullName ||
                        "Admin"}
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

export default Announcements;