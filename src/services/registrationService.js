import api from "./api";

const registrationService = {
  register: async (eventId) => {
    const response = await api.post("/registrations", {
      eventId,
    });

    return response.data;
  },

  getMyRegistrations: async () => {
    const response = await api.get(
      "/registrations/my"
    );

    return response.data;
  },

  cancelRegistration: async (registrationId) => {
    const response = await api.patch(
      `/registrations/${registrationId}/cancel`
    );

    return response.data;
  },
};

export default registrationService;