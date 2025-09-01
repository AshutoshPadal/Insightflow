// src/components/VisualizationCanvas.jsx
import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  IconButton,
} from '@mui/material';
import {
  BarChart,
  PieChart,
  ShowChart,
  TableChart,
  Close,
} from '@mui/icons-material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  LineElement,
  PointElement
);

const VisualizationCanvas = ({ data }) => {
  const [charts, setCharts] = useState([
    { id: 1, type: 'bar', title: 'Revenue by Campaign' },
    { id: 2, type: 'line', title: 'Daily Revenue Trend' },
    { id: 3, type: 'pie', title: 'Cost Distribution' },
  ]);

  const removeChart = (id) => {
    setCharts(charts.filter(chart => chart.id !== id));
  };

  const addChart = (type) => {
    const newId = charts.length > 0 ? Math.max(...charts.map(c => c.id)) + 1 : 1;
    const titles = {
      bar: 'New Bar Chart',
      line: 'New Line Chart',
      pie: 'New Pie Chart',
    };
    setCharts([...charts, { id: newId, type, title: titles[type] }]);
  };

  // Sample data for charts
  const barData = {
    labels: ['Email', 'Social', 'Search', 'Display'],
    datasets: [
      {
        label: 'Revenue',
        data: [12000, 15000, 18000, 9000],
        backgroundColor: 'rgba(0, 123, 255, 0.6)',
      },
    ],
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [
      {
        label: 'Revenue',
        data: [12000, 19000, 15000, 18000, 22000],
        borderColor: 'rgb(0, 123, 255)',
        backgroundColor: 'rgba(0, 123, 255, 0.2)',
      },
    ],
  };

  const pieData = {
    labels: ['Email', 'Social', 'Search', 'Display'],
    datasets: [
      {
        label: 'Cost',
        data: [3000, 4500, 5000, 2500],
        backgroundColor: [
          'rgba(0, 123, 255, 0.6)',
          'rgba(32, 201, 151, 0.6)',
          'rgba(255, 193, 7, 0.6)',
          'rgba(220, 53, 69, 0.6)',
        ],
      },
    ],
  };

  const renderChart = (chart) => {
    switch (chart.type) {
      case 'bar':
        return <Bar data={barData} />;
      case 'line':
        return <Line data={lineData} />;
      case 'pie':
        return <Pie data={pieData} />;
      default:
        return <Bar data={barData} />;
    }
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Chart Toolbar */}
      <Box sx={{ mb: 2, display: 'flex', gap: 1 }}>
        <Button
          variant="outlined"
          startIcon={<BarChart />}
          onClick={() => addChart('bar')}
        >
          Bar Chart
        </Button>
        <Button
          variant="outlined"
          startIcon={<ShowChart />}
          onClick={() => addChart('line')}
        >
          Line Chart
        </Button>
        <Button
          variant="outlined"
          startIcon={<PieChart />}
          onClick={() => addChart('pie')}
        >
          Pie Chart
        </Button>
        <Button
          variant="outlined"
          startIcon={<TableChart />}
          onClick={() => addChart('table')}
        >
          Table
        </Button>
      </Box>

      {/* Chart Grid */}
      {charts.length === 0 ? (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px dashed #ccc',
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            Drag charts here or click buttons above to add visualizations
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={2} sx={{ flex: 1, overflow: 'auto' }}>
          {charts.map((chart) => (
            <Grid item xs={12} md={6} key={chart.id}>
              <Paper
                elevation={3}
                sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    p: 1,
                    borderBottom: '1px solid #eee',
                  }}
                >
                  <Typography variant="subtitle1">{chart.title}</Typography>
                  <IconButton size="small" onClick={() => removeChart(chart.id)}>
                    <Close />
                  </IconButton>
                </Box>
                <Box sx={{ p: 2, flex: 1 }}>
                  {renderChart(chart)}
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default VisualizationCanvas;