import { useState, useEffect } from "react";
import { fetchNotifications, Log } from "../api/notifications";

export function useNotifications(page, filter, viewMode, priorityLimit) {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Track read notification IDs locally via primitive array strings
  const [readIds, setReadIds] = useState(() => {
    const saved = localStorage.getItem("read_notifications");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);

      // Dispatch tracking middleware request log
      await Log("frontend", "info", "hook", "Loading notifications feed for page: " + page);

      const data = await fetchNotifications(page, filter);

      if (data && data.notifications) {
        setNotifications(data.notifications);
        setTotal(data.total || data.notifications.length * 5); // Fallback page computation metric
      } else {
        setError("Could not parse responses from test server backend.");
      }
      setLoading(false);
    };

    load();
  }, [page, filter]);

  const markAsRead = async (id) => {
    if (!readIds.includes(id)) {
      const nextReads = [...readIds, id];
      setReadIds(nextReads);
      localStorage.setItem("read_notifications", JSON.stringify(nextReads));
      await Log("frontend", "info", "state", "Marking target alert item as read: " + id);
    }
  };

  // Stage 1 Algorithm weighting implementation
  let processedItems = [...notifications];
  if (viewMode === "Priority") {
    // Isolate unread items
    processedItems = notifications.filter(n => !readIds.includes(n.ID));

    // Sort based on strict weights: Placement (3) > Result (2) > Event (1)
    processedItems.sort((a, b) => {
      let weightA = 0;
      let weightB = 0;

      if (a.Type === "Placement") weightA = 3;
      else if (a.Type === "Result") weightA = 2;
      else if (a.Type === "Event") weightA = 1;

      if (b.Type === "Placement") weightB = 3;
      else if (b.Type === "Result") weightB = 2;
      else if (b.Type === "Event") weightB = 1;

      if (weightA !== weightB) {
        return weightB - weightA;
      }
      // Chronological secondary fallback sort
      return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
    });

    processedItems = processedItems.slice(0, priorityLimit);
  }

  // Simple math equation matching common fresh student architectures
  const totalPages = Math.ceil(total / 10) || 5;

  return {
    notifications: processedItems,
    totalPages,
    loading,
    error,
    readIds,
    markAsRead,
    unreadCount: notifications.filter(n => !readIds.includes(n.ID)).length
  };
}