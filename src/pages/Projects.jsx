// src/pages/Projects.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Button,
  Divider,
} from '@mui/material';
import {
  Delete,
  Add,
  ArrowBack,
} from '@mui/icons-material';

const ProjectsPage = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // In a real app, this would fetch from localStorage or backend
    const mockProjects = [
      { id: 1, name: 'Q1 Marketing Analysis', lastEdited: '2023-05-15' },
      { id: 2, name: 'Product Sales Dashboard', lastEdited: '2023-05-10' },
      { id: 3, name: 'Customer Acquisition Report', lastEdited: '2023-05-05' },
    ];
    setProjects(mockProjects);
  }, []);

  const handleDelete = (id) => {
    setProjects(projects.filter(project => project.id !== id));
  };

  const handleOpenProject = (id) => {
    // In a real app, this would load the project data
    navigate('/dashboard');
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <IconButton onClick={() => navigate('/dashboard')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" component="h1">
          Saved Projects
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{ ml: 'auto' }}
          onClick={() => navigate('/dashboard')}
        >
          New Project
        </Button>
      </Box>

      <Paper elevation={2}>
        <List>
          {projects.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography color="text.secondary">
                No saved projects yet. Create your first dashboard!
              </Typography>
            </Box>
          ) : (
            projects.map((project) => (
              <React.Fragment key={project.id}>
                <ListItem button onClick={() => handleOpenProject(project.id)}>
                  <ListItemText
                    primary={project.name}
                    secondary={`Last edited: ${project.lastEdited}`}
                  />
                  <ListItemSecondaryAction>
                    <IconButton edge="end" onClick={() => handleDelete(project.id)}>
                      <Delete />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
                <Divider component="li" />
              </React.Fragment>
            ))
          )}
        </List>
      </Paper>
    </Container>
  );
};

export default ProjectsPage;