import React from 'react';
import { Box, Typography, Paper, TextField, Button, Avatar, Grid } from '@mui/material';
import { useForm } from 'react-hook-form';

export const Profile = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log('Profile updated:', data);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Profile Settings</Typography>
      <Paper sx={{ p: 3 }}>
        <Box display="flex" alignItems="center" sx={{ mb: 3 }}>
          <Avatar sx={{ width: 32, height: 32, mr: 2 }} />
          <Button variant="outlined">Change Photo</Button>
        </Box>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField {...register('name')} label="Full Name" fullWidth defaultValue="John Doe" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField {...register('email')} label="Email" fullWidth defaultValue="john@example.com" />
            </Grid>
            <Grid item xs={12}>
              <TextField {...register('bio')} label="Bio" fullWidth multiline rows={4} defaultValue="Full-stack developer passionate about creating amazing digital experiences." />
            </Grid>
            <Grid item xs={12}>
              <Button type="submit" variant="contained">Update Profile</Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};