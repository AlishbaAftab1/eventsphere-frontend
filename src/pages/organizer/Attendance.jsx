import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    CheckCircle2,
    Users,
    UserCheck,
    UserX,
    Percent,
    Loader2,
    ScanLine,
} from "lucide-react";
import { toast } from "react-toastify";

import attendanceService from "../../services/attendanceService";

const Attendance = () => {
    const { id: eventId } = useParams();

    const [attendance, setAttendance] = useState([]);
    const [summary, setSummary] = useState({
        total: 0,
        present: 0,
        absent: 0,
        attendancePercentage: 0,
    });

    const [checkInCode, setCheckInCode] = useState("");
    const [loading, setLoading] = useState(true);
    const [marking, setMarking] = useState(false);

    const fetchAttendance = async () => {
        try {
            setLoading(true);

            const response =
                await attendanceService.getEventAttendance(eventId);

            if (response.success) {
                setAttendance(response.attendance || []);

                setSummary(
                    response.summary || {
                        total: 0,
                        present: 0,
                        absent: 0,
                        attendancePercentage: 0,
                    }
                );
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load attendance."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (eventId) {
            fetchAttendance();
        }
    }, [eventId]);

    const handleMarkAttendance = async (e) => {
        e.preventDefault();

        const code = checkInCode.trim();

        if (!code) {
            toast.warning("Please enter the participant check-in code.");
            return;
        }

        try {
            setMarking(true);

            const response =
                await attendanceService.markAttendance(code);

            if (response.success) {
                toast.success(
                    response.message ||
                    "Attendance marked successfully."
                );

                setCheckInCode("");

                await fetchAttendance();
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to mark attendance."
            );
        } finally {
            setMarking(false);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <Loader2
                    size={42}
                    className="spinner-border"
                />

                <p className="text-muted mt-3">
                    Loading attendance...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                    <Link
                        to="/organizer/events"
                        className="btn btn-outline-secondary btn-sm mb-3"
                    >
                        <ArrowLeft size={16} className="me-1" />
                        Back to My Events
                    </Link>

                    <h1 className="fw-bold mb-1">
                        Event Attendance
                    </h1>

                    <p className="text-muted mb-0">
                        Manage participant check-ins and attendance.
                    </p>
                </div>
            </div>

            {/* Mark Attendance */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4">
                    <div className="d-flex align-items-center gap-3 mb-3">
                        <div
                            className="d-flex align-items-center justify-content-center rounded-3 bg-dark text-white"
                            style={{
                                width: "48px",
                                height: "48px",
                            }}
                        >
                            <ScanLine size={24} />
                        </div>

                        <div>
                            <h4 className="fw-bold mb-1">
                                Mark Attendance
                            </h4>

                            <p className="text-muted mb-0 small">
                                Enter the participant's check-in code to
                                mark them as present.
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleMarkAttendance}
                        className="row g-2"
                    >
                        <div className="col-md-9">
                            <input
                                type="text"
                                className="form-control form-control-lg"
                                placeholder="Enter participant check-in code"
                                value={checkInCode}
                                onChange={(e) =>
                                    setCheckInCode(
                                        e.target.value.toUpperCase()
                                    )
                                }
                                disabled={marking}
                            />
                        </div>

                        <div className="col-md-3">
                            <button
                                type="submit"
                                className="btn btn-dark btn-lg w-100"
                                disabled={marking}
                            >
                                {marking ? (
                                    <>
                                        <Loader2
                                            size={18}
                                            className="spinner-border me-2"
                                        />
                                        Marking...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle2
                                            size={18}
                                            className="me-2"
                                        />
                                        Mark Present
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="alert alert-light border mt-3 mb-0 small">
                        <strong>How it works:</strong> The participant
                        generates their check-in code from their event
                        check-in section. Enter that code here to mark
                        them as present.
                    </div>
                </div>
            </div>

            {/* Summary */}
            <div className="row g-4 mb-4">
                <div className="col-md-6 col-lg-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body">
                            <Users
                                size={28}
                                className="text-primary mb-3"
                            />

                            <h3 className="fw-bold">
                                {summary.total}
                            </h3>

                            <p className="text-muted mb-0">
                                Total Participants
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body">
                            <UserCheck
                                size={28}
                                className="text-success mb-3"
                            />

                            <h3 className="fw-bold">
                                {summary.present}
                            </h3>

                            <p className="text-muted mb-0">
                                Present
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body">
                            <UserX
                                size={28}
                                className="text-danger mb-3"
                            />

                            <h3 className="fw-bold">
                                {summary.absent}
                            </h3>

                            <p className="text-muted mb-0">
                                Absent
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-lg-3">
                    <div className="card border-0 shadow-sm rounded-4 h-100">
                        <div className="card-body">
                            <Percent
                                size={28}
                                className="text-warning mb-3"
                            />

                            <h3 className="fw-bold">
                                {summary.attendancePercentage}%
                            </h3>

                            <p className="text-muted mb-0">
                                Attendance Rate
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Attendance Table */}
            <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-0">
                    <div className="p-4 border-bottom">
                        <h4 className="fw-bold mb-1">
                            Attendance Records
                        </h4>

                        <p className="text-muted mb-0">
                            View all participants and their attendance
                            status.
                        </p>
                    </div>

                    {attendance.length === 0 ? (
                        <div className="text-center py-5 px-3">
                            <Users
                                size={48}
                                className="text-muted mb-3"
                            />

                            <h5>No attendance records yet</h5>

                            <p className="text-muted mb-0">
                                Attendance records will appear here when
                                registered participants generate their
                                check-in codes.
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="px-4">Participant</th>
                                        <th>Department</th>
                                        <th>Enrollment No.</th>
                                        <th>Status</th>
                                        <th>Checked In At</th>
                                        <th>Checked In By</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {attendance.map((record) => {
                                        const student =
                                            record.student || {};

                                        const checkedInBy =
                                            record.checkedInBy || {};

                                        return (
                                            <tr key={record._id}>
                                                <td className="px-4">
                                                    <div>
                                                        <div className="fw-semibold">
                                                            {student.fullName ||
                                                                "Unknown Student"}
                                                        </div>

                                                        <small className="text-muted">
                                                            {student.email ||
                                                                "—"}
                                                        </small>
                                                    </div>
                                                </td>

                                                <td>
                                                    {student.department ||
                                                        "—"}
                                                </td>

                                                <td>
                                                    {student.enrollmentNo ||
                                                        "—"}
                                                </td>

                                                <td>
                                                    {record.attended ? (
                                                        <span className="badge bg-success">
                                                            <CheckCircle2
                                                                size={13}
                                                                className="me-1"
                                                            />
                                                            Present
                                                        </span>
                                                    ) : (
                                                        <span className="badge bg-secondary">
                                                            Absent
                                                        </span>
                                                    )}
                                                </td>

                                                <td>
                                                    {record.checkedInAt
                                                        ? new Date(
                                                            record.checkedInAt
                                                        ).toLocaleString()
                                                        : "Not checked in"}
                                                </td>

                                                <td>
                                                    {record.attended &&
                                                    checkedInBy.fullName
                                                        ? checkedInBy.fullName
                                                        : "—"}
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