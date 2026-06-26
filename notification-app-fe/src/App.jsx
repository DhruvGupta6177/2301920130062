import React from "react";
import { NotificationsPage } from "./pages/NotificationsPage";
import { CssBaseline, Box } from "@mui/material";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f6fa" }}>
      <CssBaseline />
      <NotificationsPage />
    </Box>
  );
}