import React from 'react';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import { Work, Build, Mail, Visibility } from '@mui/icons-material';

export const Dashboard = () => {
  const stats = [
    { title: 'Total Projects', value: 12, icon: <Work />, color: '#1976d2' },
    { title: 'Skills', value: 18, icon: <Build />, color: '#388e3c' },
    { title: 'Messages', value: 24, icon: <Mail />, color: '#f57c00' },
    { title: 'Profile Views', value: 1200, icon: <Visibility />, color: '#7b1fa2' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>
      
      <Box display="flex" gap={3} flexWrap="wrap" sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Card key={index} sx={{ minWidth: 200, flex: 1 }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="textSecondary" gutterBottom variant="body2">
                    {stat.title}
                  </Typography>
                  <Typography variant="h4">{stat.value}</Typography>
                </Box>
                <Box sx={{ backgroundColor: stat.color, borderRadius: '50%', p: 1.5 }}>
                  {React.cloneElement(stat.icon, { sx: { color: 'white' } })}
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box display="flex" gap={3}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Recent Projects</Typography>
            {['E-commerce Platform', 'Task Management App', 'Portfolio Website'].map((project, i) => (
              <Box key={i} display="flex" justifyContent="space-between" alignItems="center" sx={{ py: 1 }}>
                <Typography>{project}</Typography>
                <Chip label="Completed" color="success" size="small" />
              </Box>
            ))}
          </CardContent>
        </Card>
        
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>Top Skills</Typography>
            {[
              { name: 'React.js', level: 95 },
              { name: 'TypeScript', level: 90 },
              { name: 'Node.js', level: 85 }
            ].map((skill, i) => (
              <Box key={i} sx={{ mb: 2 }}>
                <Box display="flex" justifyContent="space-between">
                  <Typography>{skill.name}</Typography>
                  <Typography>{skill.level}%</Typography>
                </Box>
              </Box>
            ))}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};
