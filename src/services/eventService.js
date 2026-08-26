import api from "./api";

const eventService = {
  getEvents: async (params = {}) => {
    const response = await api.get("/events", {
      params,
    });

    return response.data;
  },

  getEventById: async (id) => {
    const response = await api.get(`/events/${id}`);

    return response.data;
  },

  getMyEvents: async () => {
    const response = await api.get("/events/organizer/my-events");

    return response.data;
  },

  createEvent: async (eventData) => {
    const response = await api.post("/events", eventData);

    return response.data;
  },

  updateEvent: async (id, eventData) => {
    const response = await api.put(
      `/events/${id}`,
      eventData
    );

    return response.data;
  },

  cancelEvent: async (id, cancellationReason) => {
    const response = await api.patch(
      `/events/${id}/cancel`,
      {
        cancellationReason,
      }
    );

    return response.data;
  },

  deleteEvent: async (id) => {
    const response = await api.delete(`/events/${id}`);

    return response.data;
  },

  getCalendarUrl: (id) => {
    return `http://localhost:5000/api/events/${id}/calendar`;
  },

  getSocialShare: async (id) => {
    const response = await api.get(
      `/events/${id}/share`
    );

    return response.data;
  },
};

export default eventService;