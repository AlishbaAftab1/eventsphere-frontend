import { useEffect, useState } from "react";
import {
  BarChart3,
  Users,
  CalendarDays,
  MessageSquare,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const Reports = () => {
  const [report, setReport] = useState({
    usersByRole: [],
    eventsByStatus: [],
    feedbackCount: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchReport = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "/admin/reports"
      );

      if (response.data.success) {
        setReport(
          response.data.report || {
            usersByRole: [],
            eventsByStatus: [],
            feedbackCount: 0,
          }
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const getValue = (array, key) => {
    const item = array.find(
      (entry) => entry._id === key
    );

    return item?.count || 0;
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <Loader2
          size={40}
          className="spinner-border"
        />

        <p className="text-muted mt-3">
          Generating reports...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h1 className="fw-bold">
          Reports & Analytics
        </h1>

        <p className="text-muted">
          Overview of users, events and feedback.
        </p>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <Users size={30} className="mb-3" />

              <h2 className="fw-bold">
                {report.usersByRole.reduce(
                  (total, item) =>
                    total + (item.count || 0),
                  0
                )}
              </h2>

              <p className="text-muted mb-0">
                Total Users
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <CalendarDays
                size={30}
                className="mb-3"
              />

              <h2 className="fw-bold">
                {report.eventsByStatus.reduce(
                  (total, item) =>
                    total + (item.count || 0),
                  0
                )}
              </h2>

              <p className="text-muted mb-0">
                Total Events
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <MessageSquare
                size={30}
                className="mb-3"
              />

              <h2 className="fw-bold">
                {report.feedbackCount}
              </h2>

              <p className="text-muted mb-0">
                Total Feedback
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">
                Users by Role
              </h5>

              {[
                ["participant", "Participants"],
                ["organizer", "Organizers"],
                ["admin", "Administrators"],
              ].map(([key, label]) => {
                const count = getValue(
                  report.usersByRole,
                  key
                );

                return (
                  <div
                    className="mb-4"
                    key={key}
                  >
                    <div className="d-flex justify-content-between mb-2">
                      <span className="fw-semibold">
                        {label}
                      </span>

                      <span>{count}</span>
                    </div>

                    <div
                      className="progress"
                      style={{ height: "10px" }}
                    >
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${
                            Math.min(count, 100)
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">
                Events by Status
              </h5>

              {[
                ["pending", "Pending"],
                ["approved", "Approved"],
                ["rejected", "Rejected"],
                ["cancelled", "Cancelled"],
                ["completed", "Completed"],
              ].map(([key, label]) => {
                const count = getValue(
                  report.eventsByStatus,
                  key
                );

                return (
                  <div
                    className="d-flex justify-content-between align-items-center border-bottom py-3"
                    key={key}
                  >
                    <span>{label}</span>

                    <span className="badge bg-dark">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm rounded-4 mt-4">
        <div className="card-body p-4">
          <div className="d-flex align-items-center gap-2">
            <BarChart3 size={24} />

            <h5 className="fw-bold mb-0">
              System Overview
            </h5>
          </div>

          <p className="text-muted mt-3 mb-0">
            EventSphere currently contains{" "}
            <strong>
              {report.feedbackCount}
            </strong>{" "}
            feedback records and provides centralized
            monitoring of users and events.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Reports;