import React, { createContext, useContext, useState, useEffect } from 'react';
import { contactApi } from '../services/api';

const ContactContext = createContext(undefined);

export const useContact = () => {
  const context = useContext(ContactContext);
  if (context === undefined) {
    throw new Error('useContact must be used within a ContactProvider');
  }
  return context;
};

export const ContactProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);

  // Fetch all contacts
  const fetchContacts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await contactApi.getAll();
      if (response.data.status === 200) {
        // Filter out deleted contacts
        const activeContacts = response.data.data.filter(contact => !contact.isDeleted);
        setContacts(activeContacts);
      } else {
        const errorMessage = response.data.message || 'Failed to fetch contacts';
        setError(errorMessage);
      }
    } catch (err) {
      console.error('Error fetching contacts:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to fetch contacts';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Delete contact
  const deleteContact = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await contactApi.delete(id);
      if (response.data.message === 'record deleted success') {
        setContacts(prev => prev.filter(contact => contact._id !== id));
        if (selectedContact && selectedContact._id === id) {
          setSelectedContact(null);
        }
        return { success: true };
      } else {
        const errorMessage = response.data.message || 'Failed to delete contact';
        setError(errorMessage);
        return { success: false, error: errorMessage };
      }
    } catch (err) {
      console.error('Error deleting contact:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to delete contact';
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

  // Clear selected contact
  const clearSelectedContact = () => {
    setSelectedContact(null);
  };

  // Load contacts on mount
  useEffect(() => {
    fetchContacts();
  }, []);

  const value = {
    contacts,
    selectedContact,
    loading,
    error,
    fetchContacts,
    deleteContact,
    clearError,
    clearSelectedContact,
    setSelectedContact,
  };

  return (
    <ContactContext.Provider value={value}>
      {children}
    </ContactContext.Provider>
  );
};
