// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Button,
  Divider,
  Tabs,
  Tab,
  IconButton,
} from '@mui/material';
import {
  Add,
  Save,
  Share,
  Download,
} from '@mui/icons-material';
import DataIngestionPanel from '../components/DataIngestionPanel';
import DataProcessingPanel from '../components/DataProcessingPanel';
import VisualizationCanvas from '../components/VisualizationCanvas';
import ChartControls from '../components/ChartControls';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [uploadedData, setUploadedData] = useState(null);
  const [processedData, setProcessedData] = useState(null);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F8F9FA' }}>
      {/* Left Sidebar */}
      <Paper
        elevation={2}
        sx={{
          width: 300,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          borderRight: '1px solid #eee',
        }}
      >
        <Typography variant="h6" gutterBottom>
          Data Sources
        </Typography>
        
        <DataIngestionPanel onDataLoad={setUploadedData} />
        
        <Divider sx={{ my: 2 }} />
        
        <Typography variant="h6" gutterBottom>
          Data Processing
        </Typography>
        
        <DataProcessingPanel 
          rawData={uploadedData} 
          onProcessed={setProcessedData} 
        />
        
        <Divider sx={{ my: 2 }} />
        
        <Typography variant="h6" gutterBottom>
          Calculated Fields
        </Typography>
        
        <Button
          variant="outlined"
          startIcon={<Add />}
          fullWidth
          sx={{ mb: 1 }}
        >
          Add Formula
        </Button>
      </Paper>

      {/* Main Content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Paper elevation={1} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
          <Typography variant="h5" sx={{ flexGrow: 1 }}>
            Dashboard Builder
          </Typography>
          
          <IconButton onClick={() => navigate('/projects')}>
            <Save />
          </IconButton>
          <IconButton onClick={() => navigate('/export')}>
            <Download />
          </IconButton>
          <IconButton>
            <Share />
          </IconButton>
        </Paper>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Dashboard" />
          <Tab label="Data Preview" />
          <Tab label="Reports" />
        </Tabs>

        {/* Visualization Area */}
        <Box sx={{ flex: 1, p: 2, overflow: 'auto' }}>
          <VisualizationCanvas data={processedData} />
        </Box>
      </Box>

      {/* Right Sidebar */}
      <Paper
        elevation={2}
        sx={{
          width: 300,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid #eee',
        }}
      >
        <Typography variant="h6" gutterBottom>
          Chart Controls
        </Typography>
        
        <ChartControls />
      </Paper>
    </Box>
  );
};

export default DashboardPage;