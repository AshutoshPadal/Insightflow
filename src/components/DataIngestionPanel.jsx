// src/components/DataIngestionPanel.jsx
import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Collapse,
  IconButton,
} from '@mui/material';
import {
  UploadFile,
  Link,
  Api,
  ExpandMore,
  ExpandLess,
} from '@mui/icons-material';
import Papa from 'papaparse';

const DataIngestionPanel = ({ onDataLoad }) => {
  const [expanded, setExpanded] = useState({
    file: true,
    google: false,
    api: false,
  });
  const [googleSheetUrl, setGoogleSheetUrl] = useState('');
  const [apiUrl, setApiUrl] = useState('');
  const [apiKey, setApiKey] = useState('');

  const toggleExpand = (section) => {
    setExpanded((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          onDataLoad({
            source: 'file',
            fileName: file.name,
            data: results.data,
            columns: results.meta.fields,
          });
        },
      });
    }
  };

  const handleGoogleSheetLoad = () => {
    // In a real app, this would fetch data from the Google Sheet
    // For demo purposes, we'll simulate data
    const mockData = [
      { date: '2023-01-01', revenue: 12000, cost: 8000, campaign: 'Email' },
      { date: '2023-01-02', revenue: 15000, cost: 9000, campaign: 'Social' },
      { date: '2023-01-03', revenue: 18000, cost: 10000, campaign: 'Search' },
    ];
    
    onDataLoad({
      source: 'google',
      url: googleSheetUrl,
      data: mockData,
      columns: ['date', 'revenue', 'cost', 'campaign'],
    });
  };

  const handleApiLoad = () => {
    // In a real app, this would fetch data from the API
    // For demo purposes, we'll simulate data
    const mockData = [
      { id: 1, product: 'Widget A', sales: 120, revenue: 2400 },
      { id: 2, product: 'Widget B', sales: 95, revenue: 1900 },
      { id: 3, product: 'Widget C', sales: 210, revenue: 4200 },
    ];
    
    onDataLoad({
      source: 'api',
      url: apiUrl,
      data: mockData,
      columns: ['id', 'product', 'sales', 'revenue'],
    });
  };

  return (
    <Box>
      {/* File Upload */}
      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
          }}
          onClick={() => toggleExpand('file')}
        >
          <Typography variant="subtitle1" sx={{ display: 'flex', alignItems: 'center' }}>
            <UploadFile sx={{ mr: 1 }} /> File Upload
          </Typography>
          <IconButton size="small">
            {expanded.file ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Box>
        <Collapse in={expanded.file}>
          <Button
            variant="outlined"
            component="label"
            fullWidth
            sx={{ mt: 1 }}
          >
            Choose CSV/XLSX File
            <input
              type="file"
              hidden
              accept=".csv,.xlsx"
              onChange={handleFileUpload}
            />
          </Button>
        </Collapse>
      </Box>

      {/* Google Sheets */}
      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
          }}
          onClick={() => toggleExpand('google')}
        >
          <Typography variant="subtitle1" sx={{ display: 'flex', alignItems: 'center' }}>
            <Link sx={{ mr: 1 }} /> Google Sheets
          </Typography>
          <IconButton size="small">
            {expanded.google ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Box>
        <Collapse in={expanded.google}>
          <TextField
            fullWidth
            size="small"
            placeholder="Paste Google Sheets URL"
            value={googleSheetUrl}
            onChange={(e) => setGoogleSheetUrl(e.target.value)}
            sx={{ mt: 1, mb: 1 }}
          />
          <Button
            variant="outlined"
            fullWidth
            onClick={handleGoogleSheetLoad}
          >
            Load Data
          </Button>
        </Collapse>
      </Box>

      {/* API Endpoint */}
      <Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
          }}
          onClick={() => toggleExpand('api')}
        >
          <Typography variant="subtitle1" sx={{ display: 'flex', alignItems: 'center' }}>
            <Api sx={{ mr: 1 }} /> API Endpoint
          </Typography>
          <IconButton size="small">
            {expanded.api ? <ExpandLess /> : <ExpandMore />}
          </IconButton>
        </Box>
        <Collapse in={expanded.api}>
          <TextField
            fullWidth
            size="small"
            placeholder="API Endpoint URL"
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value)}
            sx={{ mt: 1, mb: 1 }}
          />
          <TextField
            fullWidth
            size="small"
            placeholder="API Key (optional)"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            sx={{ mb: 1 }}
          />
          <Button
            variant="outlined"
            fullWidth
            onClick={handleApiLoad}
          >
            Fetch Data
          </Button>
        </Collapse>
      </Box>
    </Box>
  );
};

export default DataIngestionPanel;