import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    Award,
    CheckCircle2,
    Download,
    Eye,
    Loader2,
    Users,
    XCircle,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";
import attendanceService from "../../services/attendanceService";
import certificateService from "../../services/certificateService";

const MyCertificates = () => {
    const { id: eventId } = useParams();

    const [certificates, setCertificates] = useState([]);
    const [attendance, setAttendance] = useState([]);

    const [certificateType, setCertificateType] =
        useState("Participation");

    const [loading, setLoading] = useState(true);
    const [issuingStudent, setIssuingStudent] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);

            const [certificateResponse, attendanceResponse] =
                await Promise.all([
                    certificateService.getEventCertificates(eventId),
                    attendanceService.getEventAttendance(eventId),
                ]);

            if (certificateResponse.success) {
                setCertificates(
                    certificateResponse.certificates || []
                );
            }

            if (attendanceResponse.success) {
                setAttendance(
                    attendanceResponse.attendance || []
                );
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load certificate information."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (eventId) {
            fetchData();
        }
    }, [eventId]);

    const hasCertificate = (studentId) => {
        return certificates.some(
            (certificate) =>
                String(
                    certificate.student?._id ||
                    certificate.student
                ) === String(studentId)
        );
    };

    const handleIssueCertificate = async (studentId) => {
        if (!studentId) {
            toast.error("Student information is missing.");
            return;
        }

        try {
            setIssuingStudent(studentId);

            const response =
                await certificateService.issueCertificate({
                    eventId,
                    studentId,
                    certificateType,
                });

            if (response.success) {
                toast.success(
                    response.message ||
                    "Certificate issued successfully."
                );

                await fetchData();
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to issue certificate."
            );
        } finally {
            setIssuingStudent(null);
        }
    };

    const getCertificateUrl = (certificateUrl) => {
        if (!certificateUrl) return "#";

        if (
            certificateUrl.startsWith("http://") ||
            certificateUrl.startsWith("https://")
        ) {
            return certificateUrl;
        }

        const baseURL =
            api.defaults.baseURL?.replace(/\/api\/?$/, "") ||
            "http://localhost:5000";

        return `${baseURL}${certificateUrl}`;
    };

    const handleDownload = (certificateUrl, certificateNumber) => {
        const url = getCertificateUrl(certificateUrl);

        if (!url || url === "#") {
            toast.error("Certificate file is not available.");
            return;
        }

        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.download = `${certificateNumber || "certificate"}.pdf`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const eligibleParticipants = attendance.filter(
        (record) =>
            record.attended &&
            record.student?._id &&
            !hasCertificate(record.student._id)
    );

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <Loader2
                    size={42}
                    className="spinner-border"
                />

                <p className="text-muted mt-3">
                    Loading certificates...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">
            {/* Header */}
            <div className="mb-4">
                <Link
                    to="/organizer/events"
                    className="btn btn-outline-secondary btn-sm mb-3"
                >
                    <ArrowLeft size={16} className="me-1" />
                    Back to My Events
                </Link>

                <h1 className="fw-bold mb-1">
                    Event Certificates
                </h1>

                <p className="text-muted mb-0">
                    Issue certificates to participants who attended this
                    event.
                </p>
            </div>

            {/* Certificate Type */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-4">
                    <div className="row align-items-end g-3">
                        <div className="col-md-8">
                            <label className="form-label fw-semibold">
                                Certificate Type
                            </label>

                            <select
                                className="form-select"
                                value={certificateType}
                                onChange={(e) =>
                                    setCertificateType(
                                        e.target.value
                                    )
                                }
                            >
                                <option value="Participation">
                                    Participation
                                </option>

                                <option value="Winner">
                                    Winner
                                </option>

                                <option value="Runner-up">
                                    Runner-up
                                </option>

                                <option value="Appreciation">
                                    Appreciation
                                </option>
                            </select>
                        </div>

                        <div className="col-md-4">
                            <div className="alert alert-light border mb-0">
                                <Award
                                    size={18}
                                    className="me-2"
                                />
                                Certificates can only be issued to
                                participants marked as present.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Eligible Participants */}
            <div className="card border-0 shadow-sm rounded-4 mb-4">
                <div className="card-body p-0">
                    <div className="p-4 border-bottom">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h4 className="fw-bold mb-1">
                                    Eligible Participants
                                </h4>

                                <p className="text-muted mb-0">
                                    Participants who attended and do not
                                    already have a certificate.
                                </p>
                            </div>

                            <span className="badge bg-success">
                                {eligibleParticipants.length} Eligible
                            </span>
                        </div>
                    </div>

                    {eligibleParticipants.length === 0 ? (
                        <div className="text-center py-5 px-3">
                            <Users
                                size={48}
                                className="text-muted mb-3"
                            />

                            <h5>No participants available</h5>

                            <p className="text-muted mb-0">
                                There are currently no attended
                                participants waiting for a certificate.
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="px-4">
                                            Participant
                                        </th>
                                        <th>Department</th>
                                        <th>Enrollment No.</th>
                                        <th>Attendance</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {eligibleParticipants.map(
                                        (record) => {
                                            const student =
                                                record.student;

                                            return (
                                                <tr key={record._id}>
                                                    <td className="px-4">
                                                        <div className="fw-semibold">
                                                            {student.fullName}
                                                        </div>

                                                        <small className="text-muted">
                                                            {student.email}
                                                        </small>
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
                                                        <span className="badge bg-success">
                                                            <CheckCircle2
                                                                size={13}
                                                                className="me-1"
                                                            />
                                                            Present
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <button
                                                            type="button"
                                                            className="btn btn-dark btn-sm"
                                                            onClick={() =>
                                                                handleIssueCertificate(
                                                                    student._id
                                                                )
                                                            }
                                                            disabled={
                                                                issuingStudent ===
                                                                student._id
                                                            }
                                                        >
                                                            {issuingStudent ===
                                                            student._id ? (
                                                                <>
                                                                    <Loader2
                                                                        size={
                                                                            15
                                                                        }
                                                                        className="spinner-border me-1"
                                                                    />
                                                                    Issuing...
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Award
                                                                        size={
                                                                            15
                                                                        }
                                                                        className="me-1"
                                                                    />
                                                                    Issue
                                                                    Certificate
                                                                </>
                                                            )}
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Issued Certificates */}
            <div className="card border-0 shadow-sm rounded-4">
                <div className="card-body p-0">
                    <div className="p-4 border-bottom">
                        <h4 className="fw-bold mb-1">
                            Issued Certificates
                        </h4>

                        <p className="text-muted mb-0">
                            Certificates that have already been issued
                            for this event.
                        </p>
                    </div>

                    {certificates.length === 0 ? (
                        <div className="text-center py-5">
                            <Award
                                size={48}
                                className="text-muted mb-3"
                            />

                            <h5>No certificates issued yet</h5>

                            <p className="text-muted mb-0">
                                Issued certificates will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="px-4">
                                            Participant
                                        </th>
                                        <th>
                                            Certificate Number
                                        </th>
                                        <th>
                                            Type
                                        </th>
                                        <th>
                                            Issued At
                                        </th>
                                        <th>
                                            Status
                                        </th>
                                        <th>
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {certificates.map(
                                        (certificate) => {
                                            const student =
                                                certificate.student ||
                                                {};

                                            const certificateUrl =
                                                getCertificateUrl(
                                                    certificate.certificateUrl
                                                );

                                            return (
                                                <tr
                                                    key={
                                                        certificate._id
                                                    }
                                                >
                                                    <td className="px-4">
                                                        <div className="fw-semibold">
                                                            {student.fullName ||
                                                                "Unknown Student"}
                                                        </div>

                                                        <small className="text-muted">
                                                            {student.email ||
                                                                "—"}
                                                        </small>
                                                    </td>

                                                    <td>
                                                        <code>
                                                            {
                                                                certificate.certificateNumber
                                                            }
                                                        </code>
                                                    </td>

                                                    <td>
                                                        {certificate.certificateType ||
                                                            "Participation"}
                                                    </td>

                                                    <td>
                                                        {certificate.issuedAt
                                                            ? new Date(
                                                                certificate.issuedAt
                                                            ).toLocaleDateString()
                                                            : "—"}
                                                    </td>

                                                    <td>
                                                        <span className="badge bg-success">
                                                            <CheckCircle2
                                                                size={13}
                                                                className="me-1"
                                                            />
                                                            Issued
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <div className="d-flex gap-2">
                                                            <a
                                                                href={
                                                                    certificateUrl
                                                                }
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="btn btn-outline-dark btn-sm"
                                                            >
                                                                <Eye
                                                                    size={
                                                                        15
                                                                    }
                                                                    className="me-1"
                                                                />
                                                                View
                                                            </a>

                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-primary btn-sm"
                                                                onClick={() =>
                                                                    handleDownload(
                                                                        certificate.certificateUrl,
                                                                        certificate.certificateNumber
                                                                    )
                                                                }
                                                            >
                                                                <Download
                                                                    size={
                                                                        15
                                                                    }
                                                                    className="me-1"
                                                                />
                                                                Download
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyCertificates;