import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  Bell,
  CheckCheck,
  Trash2,
  CalendarDays,
  Info,
  Loader2,
} from "lucide-react";

import api from "../../services/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      setLoading(true);

      const response = await api.get("/notifications");

      if (response.data.success) {
        setNotifications(response.data.notifications || []);
        setUnreadCount(response.data.unreadCount || 0);
      }
    } catch (error) {
      console.error("Notifications error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      const response = await api.patch(
        `/notifications/${id}/read`
      );

      if (response.data.success) {
        setNotifications((prev) =>
          prev.map((notification) =>
            notification._id === id
              ? {
                  ...notification,
                  isRead: true,
                  readAt:
                    response.data.notification?.readAt ||
                    new Date().toISOString(),
                }
              : notification
          )
        );

        setUnreadCount((prev) => Math.max(prev - 1, 0));

        toast.success("Notification marked as read.");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to mark notification as read."
      );
    }
  };

  const markAllAsRead = async () => {
    try {
      const response = await api.patch(
        "/notifications/read-all"
      );

      if (response.data.success) {
        setNotifications((prev) =>
          prev.map((notification) => ({
            ...notification,
            isRead: true,
            readAt:
              notification.readAt ||
              new Date().toISOString(),
          }))
        );

        setUnreadCount(0);

        toast.success("All notifications marked as read.");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to mark notifications as read."
      );
    }
  };

  const deleteNotification = async (id) => {
    try {
      const response = await api.delete(
        `/notifications/${id}`
      );

      if (response.data.success) {
        const deletedNotification = notifications.find(
          (item) => item._id === id
        );

        setNotifications((prev) =>
          prev.filter((item) => item._id !== id)
        );

        if (deletedNotification && !deletedNotification.isRead) {
          setUnreadCount((prev) => Math.max(prev - 1, 0));
        }

        toast.success("Notification deleted.");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete notification."
      );
    }
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <div className="d-flex align-items-center gap-2">
            <Bell size={28} />
            <h2 className="fw-bold mb-0">
              Notifications
            </h2>
          </div>

          <p className="text-muted mb-0 mt-2">
            Stay updated with event announcements and important
            updates.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={markAllAsRead}
          >
            <CheckCheck size={18} className="me-2" />
            Mark all as read
          </button>
        )}
      </div>

      {loading ? (
        <div className="text-center py-5">
          <Loader2
            size={32}
            className="spinner-border"
          />
          <p className="text-muted mt-3">
            Loading notifications...
          </p>
        </div>
      ) : notifications.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body text-center py-5">
            <Bell size={48} className="text-muted mb-3" />

            <h5 className="fw-bold">
              No notifications
            </h5>

            <p className="text-muted mb-0">
              You're all caught up!
            </p>
          </div>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {notifications.map((notification) => (
            <div
              key={notification._id}
              className={`card border-0 shadow-sm rounded-4 ${
                !notification.isRead
                  ? "border-start border-primary border-4"
                  : ""
              }`}
            >
              <div className="card-body p-4">
                <div className="d-flex justify-content-between gap-3">
                  <div className="d-flex gap-3">
                    <div>
                      {notification.type === "announcement" ? (
                        <Bell size={24} />
                      ) : (
                        <Info size={24} />
                      )}
                    </div>

                    <div>
                      <div className="d-flex align-items-center gap-2 flex-wrap">
                        <h5 className="fw-bold mb-1">
                          {notification.title}
                        </h5>

                        {!notification.isRead && (
                          <span className="badge bg-primary">
                            New
                          </span>
                        )}
                      </div>

                      <p className="text-muted mb-2">
                        {notification.message}
                      </p>

                      {notification.event && (
                        <div className="small text-muted">
                          <CalendarDays
                            size={15}
                            className="me-1"
                          />
                          {notification.event.title}
                        </div>
                      )}

                      <small className="text-muted">
                        {formatDate(notification.createdAt)}
                      </small>
                    </div>
                  </div>

                  <div className="d-flex gap-2 align-items-start">
                    {!notification.isRead && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-success"
                        title="Mark as read"
                        onClick={() =>
                          markAsRead(notification._id)
                        }
                      >
                        <CheckCheck size={17} />
                      </button>
                    )}

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      title="Delete"
                      onClick={() =>
                        deleteNotification(notification._id)
                      }
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;