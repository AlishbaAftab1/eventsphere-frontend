import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    CheckCircle2,
    Copy,
    Loader2,
    QrCode,
} from "lucide-react";
import { toast } from "react-toastify";

import attendanceService from "../../services/attendanceService";

const CheckIn = () => {
    const { id: eventId } = useParams();

    const [attendance, setAttendance] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchCheckInCode = async () => {
        try {
            setLoading(true);

            const response =
                await attendanceService.getMyCheckInCode(
                    eventId
                );

            if (response.success) {
                setAttendance(response.attendance);
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to generate check-in code."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (eventId) {
            fetchCheckInCode();
        }
    }, [eventId]);

    const handleCopy = async () => {
        if (!attendance?.checkInCode) return;

        try {
            await navigator.clipboard.writeText(
                attendance.checkInCode
            );

            toast.success("Check-in code copied.");
        } catch {
            toast.error("Unable to copy the code.");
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
                    Generating your check-in code...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">
            <Link
                to="/participant/registrations"
                className="btn btn-outline-secondary btn-sm mb-4"
            >
                <ArrowLeft size={16} className="me-1" />
                Back to My Registrations
            </Link>

            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-5">
                    <div className="card border-0 shadow-sm rounded-4 text-center">
                        <div className="card-body p-5">
                            <div
                                className="d-flex align-items-center justify-content-center rounded-circle bg-dark text-white mx-auto mb-4"
                                style={{
                                    width: "70px",
                                    height: "70px",
                                }}
                            >
                                <QrCode size={34} />
                            </div>

                            <h2 className="fw-bold mb-2">
                                Event Check-In
                            </h2>

                            <p className="text-muted mb-4">
                                Show this check-in code to the event
                                organizer when you arrive.
                            </p>

                            {attendance?.eventTitle && (
                                <h5 className="fw-semibold mb-4">
                                    {attendance.eventTitle}
                                </h5>
                            )}

                            <div className="border rounded-4 p-4 bg-light mb-4">
                                <small className="text-muted d-block mb-2">
                                    Your Check-In Code
                                </small>

                                <div className="display-6 fw-bold font-monospace">
                                    {attendance?.checkInCode ||
                                        "N/A"}
                                </div>
                            </div>

                            <button
                                type="button"
                                className="btn btn-dark w-100 mb-3"
                                onClick={handleCopy}
                                disabled={!attendance?.checkInCode}
                            >
                                <Copy
                                    size={17}
                                    className="me-2"
                                />
                                Copy Check-In Code
                            </button>

                            {attendance?.attended ? (
                                <div className="alert alert-success mb-0">
                                    <CheckCircle2
                                        size={18}
                                        className="me-2"
                                    />
                                    Your attendance has already been
                                    marked.
                                </div>
                            ) : (
                                <div className="alert alert-light border mb-0 small">
                                    Your attendance will be marked by the
                                    organizer after they enter this code.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckIn;