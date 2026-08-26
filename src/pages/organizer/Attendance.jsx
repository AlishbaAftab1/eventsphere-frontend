import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  Users,
  UserCheck,
  UserX,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const Attendance = () => {
  const { eventId } = useParams();

  const [attendance, setAttendance] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    present: 0,
    absent: 0,
    attendancePercentage: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAttendance = async (showRefresh = false) => {
    if (!eventId) {
      setLoading(false);
      return;
    }

    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      /*
       * IMPORTANT:
       * Backend route is:
       * GET /attendance/event/:eventId
       *
       * NOT:
       * GET /attendance/event/:eventId/report
       */
      const response = await api.get(
        `/attendance/event/${eventId}`
      );

      if (response.data.success) {
        const records = response.data.attendance || [];

        setAttendance(records);

        /*
         * Use backend summary if available.
         * Otherwise calculate it from attendance records.
         */
        if (response.data.summary) {
          setSummary({
            total: response.data.summary.total || 0,
            present: response.data.summary.present || 0,
            absent: response.data.summary.absent || 0,
            attendancePercentage:
              response.data.summary.attendancePercentage || 0,
          });
        } else {
          const total = records.length;

          const present = records.filter(
            (record) =>
              record.attended === true ||
              record.status === "present"
          ).length;

          const absent = Math.max(total - present, 0);

          const percentage =
            total > 0
              ? Math.round((present / total) * 100)
              : 0;

          setSummary({
            total,
            present,
            absent,
            attendancePercentage: percentage,
          });
        }
      }
    } catch (error) {
      console.error(
        "ATTENDANCE FETCH ERROR:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to load attendance."
      );

      setAttendance([]);

      setSummary({
        total: 0,
        present: 0,
        absent: 0,
        attendancePercentage: 0,
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, [eventId]);

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <Loader2
            size={42}
            className="spin-animation"
          />

          <h5 className="mt-3 fw-semibold">
            Loading attendance...
          </h5>

          <p className="text-muted mb-0">
            Please wait while we load the attendance report.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

        <div>
          <Link
            to="/organizer/events"
            className="btn btn-outline-secondary btn-sm mb-3"
          >
            <ArrowLeft
              size={16}
              className="me-2"
            />
            Back to My Events
          </Link>

          <h1 className="fw-bold mb-1">
            Attendance Management
          </h1>

          <p className="text-muted mb-0">
            Monitor participant attendance and check-in records.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-dark d-flex align-items-center gap-2"
          onClick={() => fetchAttendance(true)}
          disabled={refreshing}
        >
          <RefreshCw
            size={17}
            className={
              refreshing
                ? "spin-animation"
                : ""
            }
          />

          {refreshing
            ? "Refreshing..."
            : "Refresh"}
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="row g-4 mb-4">

        {/* Total */}
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">

              <Users
                size={30}
                className="mb-3"
              />

              <h2 className="fw-bold mb-1">
                {summary.total}
              </h2>

              <p className="text-muted mb-0">
                Total Participants
              </p>

            </div>
          </div>
        </div>

        {/* Present */}
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">

              <UserCheck
                size={30}
                className="text-success mb-3"
              />

              <h2 className="fw-bold text-success mb-1">
                {summary.present}
              </h2>

              <p className="text-muted mb-0">
                Present
              </p>

            </div>
          </div>
        </div>

        {/* Absent */}
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">

              <UserX
                size={30}
                className="text-danger mb-3"
              />

              <h2 className="fw-bold text-danger mb-1">
                {summary.absent}
              </h2>

              <p className="text-muted mb-0">
                Absent
              </p>

            </div>
          </div>
        </div>

        {/* Percentage */}
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">

              <CheckCircle
                size={30}
                className="mb-3"
              />

              <h2 className="fw-bold mb-1">
                {summary.attendancePercentage}%
              </h2>

              <p className="text-muted mb-0">
                Attendance Rate
              </p>

            </div>
          </div>
        </div>

      </div>

      {/* ATTENDANCE REPORT */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

        <div className="card-body p-0">

          <div className="p-4 border-bottom">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">

              <div>
                <h5 className="fw-bold mb-1">
                  Attendance Report
                </h5>

                <p className="text-muted small mb-0">
                  Participant attendance records for this event.
                </p>
              </div>

              <span className="badge bg-dark rounded-pill px-3 py-2">
                {attendance.length} Records
              </span>

            </div>
          </div>

          {attendance.length === 0 ? (
            <div className="text-center py-5 px-3">

              <Users
                size={50}
                className="text-muted mb-3"
              />

              <h5 className="fw-semibold">
                No attendance records
              </h5>

              <p className="text-muted mb-0">
                No participant attendance has been recorded for this event yet.
              </p>

            </div>
          ) : (
            <div className="table-responsive">

              <table className="table table-hover align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th className="px-4">
                      Student
                    </th>

                    <th>
                      Department
                    </th>

                    <th>
                      Enrollment No.
                    </th>

                    <th>
                      Status
                    </th>

                    <th>
                      Checked In
                    </th>
                  </tr>
                </thead>

                <tbody>

                  {attendance.map((record) => {

                    const isPresent =
                      record.attended === true ||
                      record.status === "present";

                    return (
                      <tr key={record._id}>

                        <td className="px-4">

                          <div className="fw-semibold">
                            {record.student?.fullName ||
                              record.user?.fullName ||
                              "Unknown Student"}
                          </div>

                          <div className="small text-muted">
                            {record.student?.email ||
                              record.user?.email ||
                              "-"}
                          </div>

                        </td>

                        <td>
                          {record.student?.department ||
                            record.user?.department ||
                            "-"}
                        </td>

                        <td>
                          {record.student?.enrollmentNo ||
                            record.user?.enrollmentNo ||
                            "-"}
                        </td>

                        <td>

                          {isPresent ? (
                            <span className="badge bg-success rounded-pill">
                              <UserCheck
                                size={13}
                                className="me-1"
                              />
                              Present
                            </span>
                          ) : (
                            <span className="badge bg-danger rounded-pill">
                              <UserX
                                size={13}
                                className="me-1"
                              />
                              Absent
                            </span>
                          )}

                        </td>

                        <td>
                          {record.checkedInAt
                            ? new Date(
                                record.checkedInAt
                              ).toLocaleString()
                            : "-"}
                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Attendance;

