// src/pages/Export.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  IconButton,
} from '@mui/material';
import {
  Image,
  PictureAsPdf,
  Share,
  ArrowBack,
} from '@mui/icons-material';

const ExportPage = () => {
  const navigate = useNavigate();

  const handleExport = (format) => {
    // In a real app, this would generate the actual export
    alert(`Exporting dashboard as ${format.toUpperCase()}...`);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate('/dashboard')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" component="h1">
          Export Dashboard
        </Typography>
      </Box>

      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Export Options
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Choose how you want to export your current dashboard view
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Image sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">PNG Image</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  High-resolution image perfect for presentations and sharing
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => handleExport('png')}
                >
                  Export as PNG
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <PictureAsPdf sx={{ mr: 1, color: 'error.main' }} />
                  <Typography variant="h6">PDF Report</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Professional report with charts and summary for stakeholders
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => handleExport('pdf')}
                >
                  Export as PDF
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Share sx={{ mr: 1, color: 'secondary.main' }} />
                  <Typography variant="h6">Share Link</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Generate a shareable link to your dashboard (requires cloud saving)
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant="outlined"
                  fullWidth
                  disabled
                  onClick={() => handleExport('link')}
                >
                  Generate Shareable Link
                </Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ExportPage;