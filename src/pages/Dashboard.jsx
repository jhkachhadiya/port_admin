import React from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  LinearProgress,
} from '@mui/material';
import {
  Work,
  Build,
  Mail,
  Visibility,
  TrendingUp,
  People,
} from '@mui/icons-material';

const StatCard = ({ title, value, icon, color, trend }) => (
  <Card sx={{ height: '100%' }}>
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography color="textSecondary" gutterBottom variant="body2">
            {title}
          </Typography>
          <Typography variant="h4" component="div">
            {value}
          </Typography>
          {trend && (
            <Typography variant="body2" sx={{ color: 'success.main', display: 'flex', alignItems: 'center', mt: 1 }}>
              <TrendingUp fontSize="small" sx={{ mr: 0.5 }} />
              {trend}
            </Typography>
          )}
        </Box>
        <Box
          sx={{
            backgroundColor: color,
            borderRadius: '50%',
            p: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const SkillProgress = ({ skill, level }) => (
  <Box sx={{ mb: 2 }}>
    <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
      <Typography variant="body2">{skill}</Typography>
      <Typography variant="body2" color="textSecondary">{level}%</Typography>
    </Box>
    <LinearProgress 
      variant="determinate" 
      value={level} 
      sx={{ height: 8, borderRadius: 4 }}
    />
  </Box>
);

export const Dashboard = () => {
  const stats = [
    {
      title: 'Total Projects',
      value: 12,
      icon: <Work sx={{ color: 'white' }} />,
      color: '#1976d2',
      trend: '+2 this month',
    },
    {
      title: 'Skills',
      value: 18,
      icon: <Build sx={{ color: 'white' }} />,
      color: '#388e3c',
      trend: '+3 new skills',
    },
    {
      title: 'Messages',
      value: 24,
      icon: <Mail sx={{ color: 'white' }} />,
      color: '#f57c00',
      trend: '8 unread',
    },
    {
      title: 'Profile Views',
      value: '1.2k',
      icon: <Visibility sx={{ color: 'white' }} />,
      color: '#7b1fa2',
      trend: '+15% this week',
    },
  ];

  const topSkills = [
    { name: 'React.js', level: 95 },
    { name: 'TypeScript', level: 90 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'AWS', level: 75 },
  ];

  const recentProjects = [
    { name: 'E-commerce Platform', status: 'Completed', date: '2024-01-15' },
    { name: 'Task Management App', status: 'In Progress', date: '2024-01-10' },
    { name: 'Portfolio Website', status: 'Completed', date: '2024-01-05' },
    { name: 'Mobile Banking App', status: 'Planning', date: '2024-01-01' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>
      
      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Skills Overview */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Top Skills
            </Typography>
            {topSkills.map((skill, index) => (
              <SkillProgress key={index} skill={skill.name} level={skill.level} />
            ))}
          </Paper>
        </Grid>

        {/* Recent Projects */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Recent Projects
            </Typography>
            {recentProjects.map((project, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  py: 1.5,
                  borderBottom: index < recentProjects.length - 1 ? 1 : 0,
                  borderColor: 'divider',
                }}
              >
                <Box>
                  <Typography variant="body1">{project.name}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {project.date}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    px: 2,
                    py: 0.5,
                    borderRadius: 1,
                    backgroundColor: 
                      project.status === 'Completed' ? '#e8f5e8' :
                      project.status === 'In Progress' ? '#fff3e0' : '#e3f2fd',
                    color:
                      project.status === 'Completed' ? '#2e7d32' :
                      project.status === 'In Progress' ? '#f57c00' : '#1976d2',
                  }}
                >
                  <Typography variant="body2">{project.status}</Typography>
                </Box>
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
