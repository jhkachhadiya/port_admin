import React, { useState } from 'react';
import { Box, Container, Alert, Snackbar } from '@mui/material';
import { WorkProvider, useWork } from '../context/WorkContext';
import WorkList from '../components/work/WorkList';
import WorkForm from '../components/work/WorkForm';

const ProjectsContent = () => {
  const { createWork, updateWork, loading, error, clearError } = useWork();
  const [formOpen, setFormOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleFormSubmit = async (formData) => {
    const result = selectedWork 
      ? await updateWork(selectedWork._id, formData)
      : await createWork(formData);

    if (result.success) {
      setFormOpen(false);
      setSelectedWork(null);
      setSnackbar({
        open: true,
        message: selectedWork ? 'Work updated successfully!' : 'Work created successfully!',
        severity: 'success'
      });
    } else {
      setSnackbar({
        open: true,
        message: result.error || 'An error occurred',
        severity: 'error'
      });
    }
  };

  const handleEditWork = (work) => {
    setSelectedWork(work);
    setFormOpen(true);
  };

  const handleAddWork = () => {
    setSelectedWork(null);
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setSelectedWork(null);
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Error Alert */}
      {error && (
        <Alert 
          severity="error" 
          onClose={clearError}
          sx={{ mb: 3 }}
        >
          {error}
        </Alert>
      )}

      {/* Work List with integrated form handling */}
      <WorkList 
        onAddWork={handleAddWork}
        onEditWork={handleEditWork}
      />

      {/* Work Form Dialog */}
      <WorkForm
        open={formOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        work={selectedWork}
        loading={loading}
        error={error}
      />

      {/* Success/Error Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseSnackbar} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export const Projects = () => {
  return (
    <WorkProvider>
      <ProjectsContent />
    </WorkProvider>
  );
};
