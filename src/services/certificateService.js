import api from "./api";

const certificateService = {
    // Participant: get own certificates
    getMyCertificates: async () => {
        const response = await api.get("/certificates/my");
        return response.data;
    },

    // Organizer/Admin: get certificates of an event
    getEventCertificates: async (eventId) => {
        const response = await api.get(
            `/certificates/event/${eventId}`
        );
        return response.data;
    },

    // Organizer/Admin: issue certificate
    issueCertificate: async ({
        eventId,
        studentId,
        certificateType,
    }) => {
        const response = await api.post("/certificates/issue", {
            eventId,
            studentId,
            certificateType,
        });

        return response.data;
    },
};

export default certificateService;