import React, { useState } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
  Card,
  CardContent,
  Button,
  Chip
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";
import { Log } from "../api/notifications";

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState("Standard");
  const [priorityLimit, setPriorityLimit] = useState(10);

  const {
    notifications,
    totalPages,
    loading,
    error,
    readIds,
    markAsRead,
    unreadCount
  } = useNotifications(page, filter, viewMode, priorityLimit);

  const handleFilterChange = async (newFilter) => {
    setFilter(newFilter);
    setPage(1); // Reset back to root page offset on context switch
    await Log("frontend", "info", "component", "User modified view state criteria filters to: " + newFilter);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Badge badgeContent={unreadCount} color="primary" max={99}>
          <NotificationsIcon sx={{ fontSize: 28 }} />
        </Badge>
        <Typography variant="h5" fontWeight={700}>
          {viewMode === "Priority" ? "Urgent Priority Inbox" : "Campus System Notifications"}
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ marginBottom: 3 }}>
        <NotificationFilter
          value={filter}
          onChange={handleFilterChange}
          viewMode={viewMode}
          setViewMode={setViewMode}
          priorityLimit={priorityLimit}
          setPriorityLimit={setPriorityLimit}
        />
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">{error}</Alert>
      )}

      {!loading && !error && notifications.length === 0 && (
        <Alert severity="info">No alerts found matching your selection.</Alert>
      )}

      {!loading && !error && notifications.length > 0 && (
        <Stack spacing={1.5}>
          {notifications.map((n) => {
            const isRead = readIds.includes(n.ID);

            let chipColor = "info";
            if (n.Type === "Placement") chipColor = "error";
            else if (n.Type === "Result") chipColor = "warning";

            return (
              <Card
                key={n.ID}
                variant="outlined"
                sx={{
                  backgroundColor: isRead ? "#fbfbfb" : "#ffffff",
                  borderLeft: isRead ? "5px solid #bdc3c7" : "5px solid #2c3e50",
                  opacity: isRead ? 0.75 : 1
                }}
              >
                <CardContent sx={{ py: 2, "&:last-child": { pb: 2 } }}>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Chip label={n.Type} size="small" color={chipColor} />
                    <Typography variant="caption" color="textSecondary">
                      {new Date(n.Timestamp).toLocaleString()}
                    </Typography>
                  </Box>

                  <Typography variant="body1" sx={{ fontWeight: isRead ? "normal" : "600" }}>
                    {n.Message}
                  </Typography>

                  {!isRead && (
                    <Box display="flex" justifyContent="flex-end" mt={1}>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => markAsRead(n.ID)}
                        sx={{ textTransform: "none" }}
                      >
                        Mark as read
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}

      {!loading && viewMode === "Standard" && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}