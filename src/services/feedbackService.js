import api from "./api";

const feedbackService = {
    // Participant: submit feedback
    submitFeedback: async (feedbackData) => {
        const response = await api.post(
            "/feedback",
            feedbackData
        );

        return response.data;
    },

    // Participant: get submitted feedback
    getMyFeedback: async () => {
        const response = await api.get("/feedback/my");
        return response.data;
    },

    // Public: get event feedback
    getEventFeedback: async (eventId) => {
        const response = await api.get(
            `/feedback/event/${eventId}`
        );

        return response.data;
    },

    // Organizer/Admin: get event feedback
    getOrganizerEventFeedback: async (eventId) => {
        const response = await api.get(
            `/feedback/event/${eventId}/manage`
        );

        return response.data;
    },
};

export default feedbackService;