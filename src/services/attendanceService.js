import api from "./api";

const attendanceService = {
    // Participant: get/generate check-in code for an event
    getMyCheckInCode: async (eventId) => {
        const response = await api.get(`/attendance/my/${eventId}`);
        return response.data;
    },

    // Participant: get own attendance records
    getMyAttendance: async () => {
        const response = await api.get("/attendance/my");
        return response.data;
    },

    // Organizer/Admin: mark attendance using participant check-in code
    markAttendance: async (checkInCode) => {
        const response = await api.post("/attendance/check-in", {
            checkInCode,
        });
        return response.data;
    },

    // Organizer/Admin: get attendance of an event
    getEventAttendance: async (eventId) => {
        const response = await api.get(`/attendance/event/${eventId}`);
        return response.data;
    },
};

export default attendanceService;