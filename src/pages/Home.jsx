// src/pages/Home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from '@mui/material';
import {
  CloudUpload,
  BarChart,
  CleaningServices,
  Share,
} from '@mui/icons-material';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <CloudUpload fontSize="large" color="primary" />,
      title: 'Easy Data Import',
      description: 'Upload CSV/XLSX files or connect to Google Sheets and APIs',
    },
    {
      icon: <CleaningServices fontSize="large" color="primary" />,
      title: 'Smart Data Processing',
      description: 'Automatic data cleaning, standardization, and anomaly detection',
    },
    {
      icon: <BarChart fontSize="large" color="primary" />,
      title: 'Interactive Dashboards',
      description: 'Drag-and-drop visualization builder with cross-filtering',
    },
    {
      icon: <Share fontSize="large" color="primary" />,
      title: 'Share & Export',
      description: 'Export as PNG/PDF or save projects for later',
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F8F9FA' }}>
      {/* Hero Section */}
      <Box
        sx={{
          py: 8,
          px: 2,
          textAlign: 'center',
          backgroundColor: 'white',
          borderBottom: '1px solid #eee',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h1" component="h1" gutterBottom>
            InsightFlow
          </Typography>
          <Typography variant="h4" component="h2" gutterBottom color="text.secondary">
            Turn Raw Data into Clear Insights in Seconds
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, fontSize: '1.2rem' }} color="text.secondary">
            No coding. No waiting. Just powerful analytics for business users.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/dashboard')}
            sx={{ py: 1.5, px: 4, fontSize: '1.1rem' }}
          >
            Start Analyzing Now
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container sx={{ py: 8 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Powerful Features for Business Users
        </Typography>
        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
          sx={{ mb: 6, maxWidth: '700px', mx: 'auto' }}
        >
          InsightFlow empowers marketing managers, business analysts, and decision-makers to get insights from data without technical expertise.
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 100,
                    pt: 2,
                  }}
                >
                  {feature.icon}
                </CardMedia>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h3">
                    {feature.title}
                  </Typography>
                  <Typography>{feature.description}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Testimonial Section */}
      <Box sx={{ py: 8, backgroundColor: '#E9F7FE' }}>
        <Container>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h4" gutterBottom>
                "InsightFlow saved me hours of work every week. I can now analyze campaign performance without waiting for IT support."
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Sarah, Marketing Manager at TechStart Inc.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
              <Box
                component="img"
                src="https://placehold.co/200x200"
                alt="Sarah"
                sx={{ width: 150, height: 150, borderRadius: '50%' }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 8, textAlign: 'center', backgroundColor: 'white' }}>
        <Container>
          <Typography variant="h4" gutterBottom>
            Ready to Transform Your Data Analysis?
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/dashboard')}
            sx={{ py: 1.5, px: 4, fontSize: '1.1rem', mt: 2 }}
          >
            Get Started Free
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;