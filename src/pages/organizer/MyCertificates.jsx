import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Award,
  CalendarDays,
  User,
  Download,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const MyCertificates = () => {
  const { id } = useParams();

  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCertificates = async () => {
    try {
      setLoading(true);

      let response;

      if (id) {
        response = await api.get(`/certificates/event/${id}`);
      } else {
        setCertificates([]);
        return;
      }

      if (response.data.success) {
        setCertificates(response.data.certificates || []);
      }
    } catch (error) {
      console.error("CERTIFICATES ERROR:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load event certificates."
      );

      setCertificates([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, [id]);

  const handleDownload = (certificateUrl) => {
    if (!certificateUrl) {
      toast.error("Certificate file is not available.");
      return;
    }

    const fullUrl = certificateUrl.startsWith("http")
      ? certificateUrl
      : `http://localhost:5000${certificateUrl}`;

    window.open(fullUrl, "_blank");
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <Loader2
          size={40}
          className="spinner-border"
        />

        <p className="mt-3 text-muted">
          Loading certificates...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 className="fw-bold mb-1">
            Event Certificates
          </h1>

          <p className="text-muted mb-0">
            View certificates issued to participants of this event.
          </p>
        </div>

        <Link
          to="/organizer/events"
          className="btn btn-outline-dark d-flex align-items-center gap-2"
        >
          <ArrowLeft size={17} />
          Back to My Events
        </Link>
      </div>

      {certificates.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body text-center py-5">
            <Award
              size={55}
              className="text-muted mb-3"
            />

            <h4 className="fw-bold">
              No Certificates Yet
            </h4>

            <p className="text-muted mb-0">
              No certificates have been issued for this event yet.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="alert alert-light border rounded-4 mb-4">
            <strong>{certificates.length}</strong>{" "}
            certificate
            {certificates.length !== 1 ? "s" : ""} issued for
            this event.
          </div>

          <div className="row g-4">
            {certificates.map((certificate) => (
              <div
                className="col-md-6 col-xl-4"
                key={certificate._id}
              >
                <div className="card h-100 border-0 shadow-sm rounded-4">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div className="p-3 rounded-circle bg-light">
                        <Award size={28} />
                      </div>

                      <div>
                        <h5 className="fw-bold mb-1">
                          {certificate.certificateType ||
                            "Participation"}
                        </h5>

                        <span className="badge bg-success">
                          {certificate.status || "issued"}
                        </span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="small text-muted mb-1">
                        Certificate Number
                      </div>

                      <div className="fw-semibold">
                        {certificate.certificateNumber}
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="small text-muted mb-1">
                        <User size={14} className="me-1" />
                        Participant
                      </div>

                      <div className="fw-semibold">
                        {certificate.student?.fullName ||
                          "Participant"}
                      </div>

                      {certificate.student?.email && (
                        <div className="small text-muted">
                          {certificate.student.email}
                        </div>
                      )}
                    </div>

                    {certificate.student?.enrollmentNo && (
                      <div className="mb-3">
                        <div className="small text-muted mb-1">
                          Enrollment No.
                        </div>

                        <div>
                          {certificate.student.enrollmentNo}
                        </div>
                      </div>
                    )}

                    <div className="small text-muted mb-4">
                      <CalendarDays
                        size={14}
                        className="me-1"
                      />

                      Issued{" "}
                      {certificate.issuedAt
                        ? new Date(
                            certificate.issuedAt
                          ).toLocaleDateString()
                        : "—"}
                    </div>

                    <button
                      type="button"
                      className="btn btn-dark w-100 d-flex align-items-center justify-content-center gap-2"
                      onClick={() =>
                        handleDownload(
                          certificate.certificateUrl
                        )
                      }
                    >
                      <Download size={17} />
                      View / Download Certificate
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default MyCertificates;