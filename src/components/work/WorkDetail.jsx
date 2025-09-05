import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  Chip,
  Divider,
  IconButton,
  Avatar,
  Paper,
} from '@mui/material';
import {
  Close,
  Code,
  Work,
  Palette,
  Description,
  CalendarToday,
  Image as ImageIcon,
} from '@mui/icons-material';

const WorkDetail = ({ open, onClose, work }) => {
  if (!work) return null;

  const getImageUrl = (imagePath) => {
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:2000/uploads/${imagePath}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: { minHeight: '80vh' }
      }}
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h5" component="h1">
            {work.title}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={3}>
          {/* Main Content */}
          <Grid item xs={12} md={8}>
            {/* Thumbnail */}
            <Card sx={{ mb: 3 }}>
              <CardMedia
                component="img"
                height="300"
                image={getImageUrl(work.thumbnails)}
                alt={work.title}
                sx={{ objectFit: 'cover' }}
              />
            </Card>

            {/* Description */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Box display="flex" alignItems="center" mb={2}>
                <Description color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">Description</Typography>
              </Box>
              <Typography variant="body1" paragraph>
                {work.description}
              </Typography>
            </Paper>

            {/* Project Images */}
            {work.image && work.image.length > 0 && (
              <Paper sx={{ p: 3, mb: 3 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <ImageIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">Project Images</Typography>
                </Box>
                <Grid container spacing={2}>
                  {work.image.map((img, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Card>
                        <CardMedia
                          component="img"
                          height="200"
                          image={getImageUrl(img)}
                          alt={`${work.title} - Image ${index + 1}`}
                          sx={{ objectFit: 'cover' }}
                        />
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            )}
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            {/* Project Details */}
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Project Details
              </Typography>
              <Divider sx={{ mb: 2 }} />

              {/* Technology */}
              <Box display="flex" alignItems="center" mb={2}>
                <Code color="primary" sx={{ mr: 1 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Technology
                  </Typography>
                  <Chip
                    label={work.technology}
                    color="primary"
                    variant="outlined"
                    size="small"
                  />
                </Box>
              </Box>

              {/* Role */}
              <Box display="flex" alignItems="center" mb={2}>
                <Work color="secondary" sx={{ mr: 1 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Role
                  </Typography>
                  <Chip
                    label={work.role}
                    color="secondary"
                    variant="outlined"
                    size="small"
                  />
                </Box>
              </Box>

              {/* Branding */}
              <Box display="flex" alignItems="center" mb={2}>
                <Palette color="success" sx={{ mr: 1 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Branding
                  </Typography>
                  <Chip
                    label={work.branding}
                    color="success"
                    variant="outlined"
                    size="small"
                  />
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Dates */}
              <Box display="flex" alignItems="center" mb={1}>
                <CalendarToday color="action" sx={{ mr: 1, fontSize: 20 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Created
                  </Typography>
                  <Typography variant="body2">
                    {formatDate(work.createdAt)}
                  </Typography>
                </Box>
              </Box>

              {work.updatedAt && work.updatedAt !== work.createdAt && (
                <Box display="flex" alignItems="center">
                  <CalendarToday color="action" sx={{ mr: 1, fontSize: 20 }} />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Last Updated
                    </Typography>
                    <Typography variant="body2">
                      {formatDate(work.updatedAt)}
                    </Typography>
                  </Box>
                </Box>
              )}
            </Paper>

            {/* Quick Stats */}
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Quick Stats
              </Typography>
              <Divider sx={{ mb: 2 }} />
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2" color="text.secondary">
                  Images:
                </Typography>
                <Typography variant="body2" fontWeight="medium">
                  {work.image ? work.image.length : 0}
                </Typography>
              </Box>
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2" color="text.secondary">
                  Status:
                </Typography>
                <Chip
                  label="Published"
                  color="success"
                  size="small"
                />
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WorkDetail;
