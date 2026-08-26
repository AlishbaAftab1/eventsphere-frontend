import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  Award,
  CalendarDays,
  Download,
  ExternalLink,
  Loader2,
} from "lucide-react";

import api from "../../services/api";

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCertificates = async () => {
    try {
      setLoading(true);

      const response = await api.get("/certificates/my");

      if (response.data.success) {
        setCertificates(response.data.certificates || []);
      }
    } catch (error) {
      console.error("Certificates error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load certificates."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  const getCertificateUrl = (certificateUrl) => {
    if (!certificateUrl) return "#";

    if (certificateUrl.startsWith("http")) {
      return certificateUrl;
    }

    const baseURL =
      api.defaults.baseURL?.replace(/\/api\/?$/, "") ||
      "http://localhost:5000";

    return `${baseURL}${certificateUrl}`;
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="container py-5">
      <div className="mb-4">
        <div className="d-flex align-items-center gap-2">
          <Award size={30} />
          <h2 className="fw-bold mb-0">
            My Certificates
          </h2>
        </div>

        <p className="text-muted mt-2">
          View certificates issued to you for your event
          participation.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <Loader2
            size={32}
            className="spinner-border"
          />

          <p className="text-muted mt-3">
            Loading certificates...
          </p>
        </div>
      ) : certificates.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body text-center py-5">
            <Award
              size={52}
              className="text-muted mb-3"
            />

            <h5 className="fw-bold">
              No certificates yet
            </h5>

            <p className="text-muted mb-0">
              Certificates issued for your events will appear
              here.
            </p>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {certificates.map((certificate) => {
            const certificateUrl = getCertificateUrl(
              certificate.certificateUrl
            );

            return (
              <div
                className="col-md-6 col-lg-4"
                key={certificate._id}
              >
                <div className="card h-100 border-0 shadow-sm rounded-4">
                  <div className="card-body p-4">
                    <div className="text-center mb-3">
                      <Award size={52} />
                    </div>

                    <h5 className="fw-bold text-center">
                      {certificate.event?.title ||
                        "Event Certificate"}
                    </h5>

                    <div className="text-center mb-3">
                      <span className="badge bg-success">
                        {certificate.status || "Issued"}
                      </span>
                    </div>

                    <div className="small text-muted mb-2">
                      <strong>Certificate No:</strong>
                      <br />
                      {certificate.certificateNumber}
                    </div>

                    <div className="small text-muted mb-2">
                      <strong>Type:</strong>{" "}
                      {certificate.certificateType ||
                        "Participation"}
                    </div>

                    {certificate.event?.date && (
                      <div className="small text-muted mb-3">
                        <CalendarDays
                          size={15}
                          className="me-1"
                        />
                        {formatDate(
                          certificate.event.date
                        )}
                      </div>
                    )}

                    <div className="d-grid">
                      <a
                        href={certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-dark"
                      >
                        <ExternalLink
                          size={17}
                          className="me-2"
                        />
                        View Certificate
                      </a>
                    </div>

                    <div className="d-grid mt-2">
                      <a
                        href={certificateUrl}
                        download
                        className="btn btn-outline-primary"
                      >
                        <Download
                          size={17}
                          className="me-2"
                        />
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Certificates;