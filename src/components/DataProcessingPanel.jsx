// src/components/DataProcessingPanel.jsx
import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
} from '@mui/material';
import {
  CheckCircle,
  Warning,
  CleaningServices,
} from '@mui/icons-material';

const DataProcessingPanel = ({ rawData, onProcessed }) => {
  const [processingStatus, setProcessingStatus] = useState({
    detected: false,
    standardized: false,
    cleaned: false,
  });
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    if (rawData && rawData.data) {
      // Reset status when new data is loaded
      setProcessingStatus({
        detected: false,
        standardized: false,
        cleaned: false,
      });
      setIssues([]);
      
      // Simulate data processing
      setTimeout(() => {
        // In a real app, this would be actual data processing logic
        setProcessingStatus({
          detected: true,
          standardized: true,
          cleaned: true,
        });
        
        // Simulate detected issues
        setIssues([
          { type: 'missing', count: 5, column: 'cost' },
          { type: 'duplicate', count: 2, column: null },
          { type: 'outlier', count: 3, column: 'revenue' },
        ]);
        
        // Pass processed data to parent
        onProcessed(rawData);
      }, 1000);
    }
  }, [rawData, onProcessed]);

  const handleAutoProcess = () => {
    // In a real app, this would trigger actual processing
    setProcessingStatus({
      detected: true,
      standardized: true,
      cleaned: true,
    });
    setIssues([]);
  };

  const handleFixIssues = () => {
    // In a real app, this would apply fixes
    setIssues([]);
  };

  return (
    <Box>
      {!rawData ? (
        <Typography variant="body2" color="text.secondary">
          Upload data to begin processing
        </Typography>
      ) : (
        <>
          <Button
            variant="contained"
            startIcon={<CleaningServices />}
            fullWidth
            sx={{ mb: 2 }}
            onClick={handleAutoProcess}
          >
            Auto Process Data
          </Button>

          <List dense>
            <ListItem>
              <ListItemIcon>
                {processingStatus.detected ? (
                  <CheckCircle color="success" />
                ) : (
                  <CheckCircle color="disabled" />
                )}
              </ListItemIcon>
              <ListItemText primary="Data Types Detected" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                {processingStatus.standardized ? (
                  <CheckCircle color="success" />
                ) : (
                  <CheckCircle color="disabled" />
                )}
              </ListItemIcon>
              <ListItemText primary="Data Standardized" />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                {processingStatus.cleaned ? (
                  <CheckCircle color="success" />
                ) : (
                  <CheckCircle color="disabled" />
                )}
              </ListItemIcon>
              <ListItemText primary="Data Cleaned" />
            </ListItem>
          </List>

          {issues.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                Detected Issues:
              </Typography>
              {issues.map((issue, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 1,
                    p: 1,
                    backgroundColor: '#FFF3E0',
                    borderRadius: 1,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Warning color="warning" sx={{ mr: 1 }} />
                    <Typography variant="body2">
                      {issue.count} {issue.type} values
                      {issue.column && ` in ${issue.column}`}
                    </Typography>
                  </Box>
                  <Chip
                    label="Fix"
                    size="small"
                    onClick={handleFixIssues}
                    sx={{ cursor: 'pointer' }}
                  />
                </Box>
              ))}
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default DataProcessingPanel;