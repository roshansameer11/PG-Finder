
import { useEffect, useState } from "react";
import apiRequest from "../services/api";
import "./NotificationBell.css";

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadNotifications(showLoading = false) {
    if (showLoading) setLoading(true);

    try {
      const [allNotifications, count] = await Promise.all([
        apiRequest("/api/notifications"),
        apiRequest("/api/notifications/unread/count"),
      ]);

      setNotifications(allNotifications || []);
      setUnreadCount(Number(count) || 0);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load notifications.");
    } finally {
      if (showLoading) setLoading(false);
    }
  }

  useEffect(() => {
    loadNotifications(true);

    const interval = setInterval(() => {
      loadNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  async function handleMarkAsRead(notificationId) {
    try {
      await apiRequest(
        `/api/notifications/${notificationId}/read`,
        { method: "PUT" }
      );

      await loadNotifications();
    } catch (err) {
      setError(err.message || "Unable to mark notification as read.");
    }
  }

  function formatDate(date) {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="notification-container">
      <button
        type="button"
        className="notification-bell-button"
        onClick={() => {
          setIsOpen((previous) => !previous);
          if (!isOpen) loadNotifications();
        }}
        aria-label="Notifications"
      >
        <span className="notification-bell-icon">🔔</span>

        {unreadCount > 0 && (
          <span className="notification-count">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>

            <button
              type="button"
              onClick={() => loadNotifications(true)}
              title="Refresh notifications"
            >
              ↻
            </button>
          </div>

          {error && <p className="notification-error">{error}</p>}

          {loading ? (
            <p className="notification-empty">Loading notifications...</p>
          ) : notifications.length === 0 ? (
            <p className="notification-empty">
              You have no notifications.
            </p>
          ) : (
            <div className="notification-list">
              {notifications.map((notification) => {
                const isRead =
                  notification.isRead ?? notification.read ?? false;

                return (
                  <div
                    key={notification.id}
                    className={`notification-item ${
                      isRead ? "read" : "unread"
                    }`}
                  >
                    <div className="notification-item-content">
                      <div className="notification-item-top">
                        <strong>{notification.type || "Update"}</strong>

                        {!isRead && (
                          <span className="notification-unread-dot" />
                        )}
                      </div>

                      <p>{notification.message}</p>

                      <small>
                        {formatDate(notification.createdAt)}
                      </small>
                    </div>

                    {!isRead && (
                      <button
                        type="button"
                        className="mark-read-button"
                        onClick={() =>
                          handleMarkAsRead(notification.id)
                        }
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
