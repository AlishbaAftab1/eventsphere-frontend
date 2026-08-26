import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import eventService from "../../services/eventService";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    department: "",
    eventType: "",
    status: "upcoming",
  });

  const loadEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await eventService.getEvents(
        filters
      );

      setEvents(response.events || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load events."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadEvents();
  };

  return (
    <div className="events-page container py-5">
      <div className="text-center mb-5">
        <span className="badge bg-primary mb-3">
          EVENTS
        </span>

        <h1 className="fw-bold">
          Discover College Events
        </h1>

        <p className="text-muted">
          Find competitions, workshops, seminars,
          cultural activities and more.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="card shadow-sm border-0 p-3 mb-5"
      >
        <div className="row g-3">
          <div className="col-md-5">
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={handleChange}
              className="form-control"
              placeholder="Search events..."
            />
          </div>

          <div className="col-md-3">
            <select
              name="category"
              value={filters.category}
              onChange={handleChange}
              className="form-select"
            >
              <option value="">All Categories</option>
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Sports">Sports</option>
              <option value="Academic">Academic</option>
              <option value="Workshop">Workshop</option>
              <option value="Seminar">Seminar</option>
              <option value="Competition">
                Competition
              </option>
              <option value="Annual Day">
                Annual Day
              </option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="col-md-2">
            <select
              name="status"
              value={filters.status}
              onChange={handleChange}
              className="form-select"
            >
              <option value="upcoming">
                Upcoming
              </option>
              <option value="">All</option>
              <option value="past">Past</option>
            </select>
          </div>

          <div className="col-md-2">
            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {loading && (
        <div className="text-center py-5">
          <div
            className="spinner-border text-primary"
            role="status"
          ></div>

          <p className="mt-3">
            Loading events...
          </p>
        </div>
      )}

      {error && !loading && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {!loading && !error && events.length === 0 && (
        <div className="text-center py-5">
          <div style={{ fontSize: "4rem" }}>📅</div>

          <h3>No events found</h3>

          <p className="text-muted">
            Try changing your search or filters.
          </p>
        </div>
      )}

      {!loading && events.length > 0 && (
        <div className="row g-4">
          {events.map((event) => (
            <div
              className="col-md-6 col-lg-4"
              key={event._id}
            >
              <div className="card h-100 border-0 shadow-sm event-card">
                {event.bannerImage ? (
                  <img
                    src={event.bannerImage}
                    alt={event.title}
                    className="card-img-top"
                    style={{
                      height: "210px",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      height: "210px",
                      background:
                        "linear-gradient(135deg, #667eea, #764ba2)",
                      color: "white",
                      fontSize: "4rem",
                    }}
                  >
                    🎟️
                  </div>
                )}

                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="badge bg-primary">
                      {event.category}
                    </span>

                    {event.isFeatured && (
                      <span className="badge bg-warning text-dark">
                        Featured
                      </span>
                    )}
                  </div>

                  <h4 className="card-title">
                    {event.title}
                  </h4>

                  <p className="text-muted small">
                    {event.description?.length > 120
                      ? `${event.description.substring(
                          0,
                          120
                        )}...`
                      : event.description}
                  </p>

                  <div className="small mb-3">
                    <div>📍 {event.venue}</div>

                    <div>
                      📅{" "}
                      {new Date(
                        event.date
                      ).toLocaleDateString()}
                    </div>

                    <div>
                      🕐 {event.startTime} -{" "}
                      {event.endTime}
                    </div>

                    <div>
                      💺 {event.seatsAvailable} seats
                      available
                    </div>
                  </div>

                  <Link
                    to={`/events/${event._id}`}
                    className="btn btn-outline-primary mt-auto"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Events;