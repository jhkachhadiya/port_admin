import React, { createContext, useContext, useState, useEffect } from 'react';
import { workApi } from '../services/api';

const WorkContext = createContext(undefined);

export const useWork = () => {
  const context = useContext(WorkContext);
  if (context === undefined) {
    throw new Error('useWork must be used within a WorkProvider');
  }
  return context;
};

export const WorkProvider = ({ children }) => {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedWork, setSelectedWork] = useState(null);

  // Fetch all works
  const fetchWorks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await workApi.getAll();
      if (response.data.status === 200) {
        setWorks(response.data.data);
      } else {
        setError('Failed to fetch works');
      }
    } catch (err) {
      console.error('Error fetching works:', err);
      setError(err.response?.data?.message || 'Failed to fetch works');
    } finally {
      setLoading(false);
    }
  };

  // Fetch single work by ID
  const fetchWorkById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await workApi.getById(id);
      if (response.data.data) {
        setSelectedWork(response.data.data);
        return response.data.data;
      } else {
        setError('Work not found');
        return null;
      }
    } catch (err) {
      console.error('Error fetching work:', err);
      setError(err.response?.data?.message || 'Failed to fetch work');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Create new work
  const createWork = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await workApi.create(formData);
      if (response.data.data) {
        setWorks(prev => [response.data.data, ...prev]);
        return { success: true, data: response.data.data };
      } else {
        const errorMessage = response.data.message || 'Failed to create work';
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (err) {
      console.error('Error creating work:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to create work';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Update work
  const updateWork = async (id, formData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await workApi.update(id, formData);
      if (response.data.status === 200) {
        setWorks(prev => 
          prev.map(work => 
            work._id === id ? response.data.data : work
          )
        );
        if (selectedWork && selectedWork._id === id) {
          setSelectedWork(response.data.data);
        }
        return { success: true, data: response.data.data };
      } else {
        const errorMessage = response.data.message || 'Failed to update work';
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (err) {
      console.error('Error updating work:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to update work';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Delete work
  const deleteWork = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await workApi.delete(id);
      if (response.data.message === 'record deleted success') {
        setWorks(prev => prev.filter(work => work._id !== id));
        if (selectedWork && selectedWork._id === id) {
          setSelectedWork(null);
        }
        return { success: true };
      } else {
        const errorMessage = response.data.message || 'Failed to delete work';
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (err) {
      console.error('Error deleting work:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to delete work';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  // Clear error
  const clearError = () => {
    setError(null);
  };

  // Clear selected work
  const clearSelectedWork = () => {
    setSelectedWork(null);
  };

  // Load works on mount
  useEffect(() => {
    fetchWorks();
  }, []);

  const value = {
    works,
    selectedWork,
    loading,
    error,
    fetchWorks,
    fetchWorkById,
    createWork,
    updateWork,
    deleteWork,
    clearError,
    clearSelectedWork,
    setSelectedWork,
  };

  return (
    <WorkContext.Provider value={value}>
      {children}
    </WorkContext.Provider>
  );
};
