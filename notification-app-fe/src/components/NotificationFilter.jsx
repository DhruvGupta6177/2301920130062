import React from "react";
import { ToggleButton, ToggleButtonGroup, Box, Select, MenuItem, FormControl, InputLabel } from "@mui/material";

const filters = ["All", "Placement", "Result", "Event"];

export function NotificationFilter({ value, onChange, viewMode, setViewMode, priorityLimit, setPriorityLimit }) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>

      {/* Dynamic Selector to toggle across standard feeds vs calculated tracking sets */}
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>View Mode</InputLabel>
          <Select
            value={viewMode}
            label="View Mode"
            onChange={(e) => setViewMode(e.target.value)}
          >
            <MenuItem value="Standard">Standard Feed</MenuItem>
            <MenuItem value="Priority">Priority Inbox</MenuItem>
          </Select>
        </FormControl>

        {viewMode === "Priority" && (
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Show Top</InputLabel>
            <Select
              value={priorityLimit}
              label="Show Top"
              onChange={(e) => setPriorityLimit(Number(e.target.value))}
            >
              <MenuItem value={10}>Top 10</MenuItem>
              <MenuItem value={15}>Top 15</MenuItem>
              <MenuItem value={20}>Top 20</MenuItem>
            </Select>
          </FormControl>
        )}
      </Box>

      {viewMode === "Standard" && (
        <ToggleButtonGroup
          value={value}
          exclusive
          size="small"
          onChange={(e, nextVal) => { if (nextVal !== null) onChange(nextVal); }}
          sx={{ flexWrap: "wrap", gap: 0.5 }}
        >
          {filters.map((type) => (
            <ToggleButton key={type} value={type} sx={{ textTransform: "none", px: 2 }}>
              {type}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      )}
    </Box>
  );
}