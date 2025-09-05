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
  CardContent,
  Avatar,
  Divider,
  Paper,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Close,
  Email,
  Phone,
  Person,
  Message,
  CalendarToday,
  AccessTime,
} from '@mui/icons-material';

const MessageDetail = ({ open, onClose, contact }) => {
  if (!contact) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { minHeight: '70vh' }
      }}
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h5" component="h1">
            Message Details
          </Typography>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={3}>
          {/* Contact Information */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 80, height: 80, mb: 2 }}>
                  {getInitials(contact.name)}
                </Avatar>
                <Typography variant="h6" align="center">
                  {contact.name}
                </Typography>
              </Box>

              <Divider sx={{ mb: 2 }} />

              {/* Email */}
              <Box display="flex" alignItems="center" mb={2}>
                <Email color="primary" sx={{ mr: 1 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Email
                  </Typography>
                  <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>
                    {contact.email}
                  </Typography>
                </Box>
              </Box>

              {/* Phone */}
              <Box display="flex" alignItems="center" mb={2}>
                <Phone color="secondary" sx={{ mr: 1 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Phone
                  </Typography>
                  <Typography variant="body2">
                    {contact.phone}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Date & Time */}
              <Box display="flex" alignItems="center" mb={1}>
                <CalendarToday color="action" sx={{ mr: 1, fontSize: 20 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Date
                  </Typography>
                  <Typography variant="body2">
                    {formatDate(contact.createdAt)}
                  </Typography>
                </Box>
              </Box>

              <Box display="flex" alignItems="center">
                <AccessTime color="action" sx={{ mr: 1, fontSize: 20 }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Time
                  </Typography>
                  <Typography variant="body2">
                    {formatTime(contact.createdAt)}
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Quick Actions */}
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Divider sx={{ mb: 2 }} />
              
              <Box display="flex" flexDirection="column" gap={1}>
                <Button
                  variant="outlined"
                  startIcon={<Email />}
                  href={`mailto:${contact.email}`}
                  fullWidth
                >
                  Reply via Email
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Phone />}
                  href={`tel:${contact.phone}`}
                  fullWidth
                >
                  Call
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Message Content */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Box display="flex" alignItems="center" mb={2}>
                <Message color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6">
                  Message
                </Typography>
              </Box>
              
              <Divider sx={{ mb: 3 }} />

              <Typography 
                variant="body1" 
                sx={{ 
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.6,
                  fontSize: '1.1rem'
                }}
              >
                {contact.description}
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Close
        </Button>
        <Button
          variant="contained"
          startIcon={<Email />}
          href={`mailto:${contact.email}`}
        >
          Reply
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MessageDetail;
