// src/components/ChartControls.jsx
import React from 'react';
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Divider,
  Switch,
  FormControlLabel,
} from '@mui/material';

const ChartControls = () => {
  return (
    <Box>
      <Typography variant="subtitle1" gutterBottom>
        Chart Type
      </Typography>
      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Chart Type</InputLabel>
        <Select defaultValue="bar" label="Chart Type">
          <MenuItem value="bar">Bar Chart</MenuItem>
          <MenuItem value="line">Line Chart</MenuItem>
          <MenuItem value="pie">Pie Chart</MenuItem>
          <MenuItem value="scatter">Scatter Plot</MenuItem>
          <MenuItem value="table">Data Table</MenuItem>
        </Select>
      </FormControl>

      <Typography variant="subtitle1" gutterBottom>
        Data Mapping
      </Typography>
      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>X-Axis</InputLabel>
        <Select defaultValue="date" label="X-Axis">
          <MenuItem value="date">Date</MenuItem>
          <MenuItem value="campaign">Campaign</MenuItem>
          <MenuItem value="product">Product</MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Y-Axis</InputLabel>
        <Select defaultValue="revenue" label="Y-Axis">
          <MenuItem value="revenue">Revenue</MenuItem>
          <MenuItem value="cost">Cost</MenuItem>
          <MenuItem value="profit">Profit</MenuItem>
          <MenuItem value="sales">Sales</MenuItem>
        </Select>
      </FormControl>

      <Typography variant="subtitle1" gutterBottom>
        Display Options
      </Typography>
      <TextField
        fullWidth
        size="small"
        label="Chart Title"
        defaultValue="Revenue by Campaign"
        sx={{ mb: 2 }}
      />

      <FormControlLabel
        control={<Switch defaultChecked />}
        label="Show Legend"
        sx={{ mb: 1 }}
      />
      <FormControlLabel
        control={<Switch defaultChecked />}
        label="Enable Cross-filtering"
        sx={{ mb: 2 }}
      />

      <Divider sx={{ my: 2 }} />

      <Typography variant="subtitle1" gutterBottom>
        Filters
      </Typography>
      <FormControl fullWidth size="small" sx={{ mb: 2 }}>
        <InputLabel>Apply Filter</InputLabel>
        <Select label="Apply Filter">
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value="last30">Last 30 Days</MenuItem>
          <MenuItem value="q1">Q1 2023</MenuItem>
          <MenuItem value="email">Email Campaigns</MenuItem>
        </Select>
      </FormControl>

      <Button variant="contained" fullWidth sx={{ mt: 2 }}>
        Apply Changes
      </Button>
    </Box>
  );
};

export default ChartControls;