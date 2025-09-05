import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  CardMedia,
  CardActions,
  Divider,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  MoreVert,
  Image as ImageIcon,
  Code,
  Work,
  Palette,
  Description,
} from '@mui/icons-material';
import { useWork } from '../../context/WorkContext';
import WorkDetail from './WorkDetail';

const WorkList = ({ onAddWork, onEditWork }) => {
  const {
    works,
    loading,
    error,
    deleteWork,
    clearError,
  } = useWork();

  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [workToDelete, setWorkToDelete] = useState(null);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [menuWork, setMenuWork] = useState(null);

  const handleAddWorkClick = () => {
    onAddWork();
  };

  const handleEditWorkClick = (work) => {
    onEditWork(work);
    setMenuAnchor(null);
  };

  const handleViewWork = (work) => {
    setSelectedWork(work);
    setDetailOpen(true);
    setMenuAnchor(null);
  };

  const handleDeleteClick = (work) => {
    setWorkToDelete(work);
    setDeleteDialogOpen(true);
    setMenuAnchor(null);
  };

  const handleDeleteConfirm = async () => {
    if (workToDelete) {
      const result = await deleteWork(workToDelete._id);
      if (result.success) {
        setDeleteDialogOpen(false);
        setWorkToDelete(null);
      }
    }
  };

  const handleMenuOpen = (event, work) => {
    setMenuAnchor(event.currentTarget);
    setMenuWork(work);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setMenuWork(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getImageUrl = (imagePath) => {
    if (imagePath.startsWith('http')) return imagePath;
    return `http://localhost:2000/uploads/${imagePath}`;
  };

  if (loading && works.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Work Portfolio
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddWorkClick}
          size="large"
        >
          Add New Work
        </Button>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert 
          severity="error" 
          onClose={clearError}
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      )}

      {/* Work Grid */}
      {works.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <ImageIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No work items found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Start building your portfolio by adding your first work item.
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAddWorkClick}
            >
              Add Your First Work
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {works.map((work) => (
            <Grid item xs={12} sm={6} md={4} key={work._id}>
              <Card 
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  }
                }}
              >
                {/* Thumbnail */}
                <CardMedia
                  component="img"
                  height="200"
                  image={getImageUrl(work.thumbnails)}
                  alt={work.title}
                  sx={{ objectFit: 'cover' }}
                />

                <CardContent sx={{ flexGrow: 1 }}>
                  {/* Title */}
                  <Typography variant="h6" component="h2" gutterBottom noWrap>
                    {work.title}
                  </Typography>

                  {/* Description */}
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ 
                      mb: 2,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {work.description}
                  </Typography>

                  {/* Technology Chips */}
                  <Box sx={{ mb: 2 }}>
                    <Chip
                      icon={<Code />}
                      label={work.technology}
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ mr: 1, mb: 1 }}
                    />
                    <Chip
                      icon={<Work />}
                      label={work.role}
                      size="small"
                      color="secondary"
                      variant="outlined"
                      sx={{ mr: 1, mb: 1 }}
                    />
                    <Chip
                      icon={<Palette />}
                      label={work.branding}
                      size="small"
                      color="success"
                      variant="outlined"
                      sx={{ mb: 1 }}
                    />
                  </Box>

                  {/* Date */}
                  <Typography variant="caption" color="text.secondary">
                    Created: {formatDate(work.createdAt)}
                  </Typography>
                </CardContent>

                <Divider />

                <CardActions sx={{ justifyContent: 'space-between', p: 1 }}>
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => handleViewWork(work)}
                      color="primary"
                    >
                      <Visibility />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleEditWorkClick(work)}
                      color="secondary"
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDeleteClick(work)}
                      color="error"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                  
                  <IconButton
                    size="small"
                    onClick={(e) => handleMenuOpen(e, work)}
                  >
                    <MoreVert />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}


      {/* Work Detail Dialog */}
      <WorkDetail
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        work={selectedWork}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{workToDelete?.title}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={loading}
          >
            {loading ? <CircularProgress size={20} /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Context Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => handleViewWork(menuWork)}>
          <ListItemIcon>
            <Visibility fontSize="small" />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleEditWorkClick(menuWork)}>
          <ListItemIcon>
            <Edit fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleDeleteClick(menuWork)}>
          <ListItemIcon>
            <Delete fontSize="small" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default WorkList;
