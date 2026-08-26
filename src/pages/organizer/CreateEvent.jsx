import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { CalendarPlus, Loader2 } from "lucide-react";

import api from "../../services/api";

const CreateEvent = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Technical",
    eventType: "",
    department: "",
    venue: "",
    date: "",
    startTime: "",
    endTime: "",
    registrationDeadline: "",
    capacity: "",
    waitlistEnabled: true,
    eligibility: "Open to all students",
    bannerImage: "",
    rulebook: "",
    isFeatured: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.description ||
      !formData.eventType ||
      !formData.department ||
      !formData.venue ||
      !formData.date ||
      !formData.startTime ||
      !formData.endTime ||
      !formData.registrationDeadline ||
      !formData.capacity
    ) {
      toast.error(
        "Please fill all required event fields."
      );
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...formData,
        capacity: Number(formData.capacity),
      };

      const response = await api.post(
        "/events",
        payload
      );

      if (response.data.success) {
        toast.success(
          "Event created and submitted for approval."
        );

        navigate("/organizer/events");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create event."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold">
          Create New Event
        </h1>

        <p className="text-muted">
          Submit your event for administrator approval.
        </p>
      </div>

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4 p-lg-5">
          <form onSubmit={handleSubmit}>
            <div className="row g-4">
              <div className="col-12">
                <h5 className="fw-bold">
                  Basic Information
                </h5>
              </div>

              <div className="col-md-8">
                <label className="form-label fw-semibold">
                  Event Title *
                </label>

                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter event title"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Category *
                </label>

                <select
                  name="category"
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="Technical">
                    Technical
                  </option>
                  <option value="Cultural">
                    Cultural
                  </option>
                  <option value="Sports">
                    Sports
                  </option>
                  <option value="Academic">
                    Academic
                  </option>
                  <option value="Workshop">
                    Workshop
                  </option>
                  <option value="Seminar">
                    Seminar
                  </option>
                  <option value="Competition">
                    Competition
                  </option>
                  <option value="Annual Day">
                    Annual Day
                  </option>
                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Event Type *
                </label>

                <input
                  type="text"
                  name="eventType"
                  className="form-control"
                  value={formData.eventType}
                  onChange={handleChange}
                  placeholder="e.g. Competition, Seminar"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Department *
                </label>

                <input
                  type="text"
                  name="department"
                  className="form-control"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g. Computer Science"
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">
                  Description *
                </label>

                <textarea
                  name="description"
                  className="form-control"
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your event..."
                />
              </div>

              <div className="col-12">
                <h5 className="fw-bold mt-2">
                  Schedule & Venue
                </h5>
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Event Date *
                </label>

                <input
                  type="date"
                  name="date"
                  className="form-control"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Start Time *
                </label>

                <input
                  type="time"
                  name="startTime"
                  className="form-control"
                  value={formData.startTime}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  End Time *
                </label>

                <input
                  type="time"
                  name="endTime"
                  className="form-control"
                  value={formData.endTime}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-8">
                <label className="form-label fw-semibold">
                  Venue *
                </label>

                <input
                  type="text"
                  name="venue"
                  className="form-control"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Main Auditorium"
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Capacity *
                </label>

                <input
                  type="number"
                  name="capacity"
                  className="form-control"
                  min="1"
                  value={formData.capacity}
                  onChange={handleChange}
                  placeholder="100"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Registration Deadline *
                </label>

                <input
                  type="date"
                  name="registrationDeadline"
                  className="form-control"
                  value={formData.registrationDeadline}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Eligibility
                </label>

                <input
                  type="text"
                  name="eligibility"
                  className="form-control"
                  value={formData.eligibility}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12">
                <h5 className="fw-bold mt-2">
                  Optional Details
                </h5>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Banner Image URL
                </label>

                <input
                  type="url"
                  name="bannerImage"
                  className="form-control"
                  value={formData.bannerImage}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                />

                <small className="text-muted">
                  You can use an Unsplash image URL.
                </small>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Rulebook URL
                </label>

                <input
                  type="url"
                  name="rulebook"
                  className="form-control"
                  value={formData.rulebook}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </div>

              <div className="col-12">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="waitlistEnabled"
                    id="waitlistEnabled"
                    checked={formData.waitlistEnabled}
                    onChange={handleChange}
                  />

                  <label
                    className="form-check-label"
                    htmlFor="waitlistEnabled"
                  >
                    Enable waitlist
                  </label>
                </div>

                <div className="form-check mt-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="isFeatured"
                    id="isFeatured"
                    checked={formData.isFeatured}
                    onChange={handleChange}
                  />

                  <label
                    className="form-check-label"
                    htmlFor="isFeatured"
                  >
                    Request featured event
                  </label>
                </div>
              </div>

              <div className="col-12">
                <hr />

                <button
                  type="submit"
                  className="btn btn-dark btn-lg"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={18}
                        className="me-2"
                      />
                      Creating Event...
                    </>
                  ) : (
                    <>
                      <CalendarPlus
                        size={18}
                        className="me-2"
                      />
                      Submit Event
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;