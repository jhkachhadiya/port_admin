import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  IconButton,
  Menu,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  MoreVert,
  Code,
  Storage,
  Cloud,
  Brush,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  name: yup.string().required('Skill name is required'),
  level: yup.number().min(0).max(100).required('Skill level is required'),
  category: yup.string().required('Category is required'),
});

const categoryIcons = {
  Frontend: <Code />,
  Backend: <Code />,
  Database: <Storage />,
  Cloud: <Cloud />,
  Design: <Brush />,
  Other: <Code />,
};

const categoryColors = {
  Frontend: '#2196f3',
  Backend: '#4caf50',
  Database: '#ff9800',
  Cloud: '#9c27b0',
  Design: '#e91e63',
  Other: '#607d8b',
};

export const Skills = () => {
  const [open, setOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Mock data
  const [skills, setSkills] = useState([
    { id: '1', name: 'React.js', level: 95, category: 'Frontend', createdAt: '2024-01-01' },
    { id: '2', name: 'JavaScript', level: 90, category: 'Frontend', createdAt: '2024-01-02' },
    { id: '3', name: 'Node.js', level: 85, category: 'Backend', createdAt: '2024-01-03' },
    { id: '4', name: 'Python', level: 80, category: 'Backend', createdAt: '2024-01-04' },
    { id: '5', name: 'PostgreSQL', level: 80, category: 'Database', createdAt: '2024-01-05' },
    { id: '6', name: 'AWS', level: 75, category: 'Cloud', createdAt: '2024-01-06' },
    { id: '7', name: 'Figma', level: 75, category: 'Design', createdAt: '2024-01-07' },
  ]);

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Cloud', 'Design', 'Other'];

  const filteredSkills = filterCategory === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === filterCategory);

  const skillsByCategory = categories.slice(1).reduce((acc, category) => {
    acc[category] = skills.filter(skill => skill.category === category);
    return acc;
  }, {});

  const handleOpenDialog = (skill) => {
    if (skill) {
      setEditingSkill(skill);
      reset({
        name: skill.name,
        level: skill.level,
        category: skill.category,
      });
    } else {
      setEditingSkill(null);
      reset({
        name: '',
        level,
        category: 'Frontend',
      });
    }
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setEditingSkill(null);
    reset();
  };

  const onSubmit = (data) => {
    if (editingSkill) {
      setSkills(prev => prev.map(s => 
        s.id === editingSkill.id 
          ? { ...s, ...data, category: data.category }
          : s));
    } else {
      const newSkill = {
        id: Date.now().toString(),
        ...data,
        category: data.category,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setSkills(prev => [...prev, newSkill]);
    }
    
    handleCloseDialog();
  };

  const handleMenuClick = (event, skill) => {
    setAnchorEl(event.currentTarget);
    setSelectedSkill(skill);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedSkill(null);
  };

  const handleEdit = () => {
    if (selectedSkill) {
      handleOpenDialog(selectedSkill);
    }
    handleMenuClose();
  };

  const handleDelete = () => {
    if (selectedSkill) {
      setSkills(prev => prev.filter(s => s.id !== selectedSkill.id));
    }
    handleMenuClose();
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4">Skills</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
        >
          Add Skill
        </Button>
      </Box>

      {/* Filter */}
      <Box sx={{ mb: 3 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Filter by Category</InputLabel>
          <Select
            value={filterCategory}
            label="Filter by Category"
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Skills by Category */}
      {filterCategory === 'All' ? (
        <Grid container spacing={3}>
          {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <Grid item xs={12} md={6} key={category}>
              <Paper sx={{ p: 2, height: '100%' }}>
                <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      backgroundColor: categoryColors[category],
                      borderRadius: '50%',
                      p: 1.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 1,
                    }}
                  >
                    {React.cloneElement(categoryIcons[category], {
                      sx: { color: 'white' }
                    })}
                  </Box>
                  <Typography variant="h6">{category}</Typography>
                  <Chip 
                    label={categorySkills.length} 
                    size="small" 
                    sx={{ ml: 'auto' }}
                  />
                </Box>
                {categorySkills.map((skill) => (
                  <Box key={skill.id} sx={{ mb: 2 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="body1">{skill.name}</Typography>
                      <Box display="flex" alignItems="center">
                        <Typography variant="body2" color="textSecondary" sx={{ mr: 1 }}>
                          {skill.level}%
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuClick(e, skill)}
                        >
                          <MoreVert fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={skill.level}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: 'grey.200',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: categoryColors[skill.category],
                        },
                      }}
                    />
                  </Box>
                ))}
                {categorySkills.length === 0 && (
                  <Typography color="textSecondary" variant="body2">
                    No skills in this category yet.
                  </Typography>
                )}
              </Paper>
            </Grid>
          ))}
        </Grid>
      ) : (
        // Filtered view
        <Grid container spacing={2}>
          {filteredSkills.map((skill) => (
            <Grid item xs={12} sm={6} md={4} key={skill.id}>
              <Card>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Box>
                      <Typography variant="h6">{skill.name}</Typography>
                      <Chip 
                        label={skill.category} 
                        size="small" 
                        sx={{ 
                          backgroundColor: categoryColors[skill.category],
                          color: 'white',
                          mt: 1
                        }}
                      />
                    </Box>
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, skill)}
                    >
                      <MoreVert />
                    </IconButton>
                  </Box>
                  <Box sx={{ mt: 2 }}>
                    <Box display="flex" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2">Proficiency</Typography>
                      <Typography variant="body2">{skill.level}%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={skill.level}
                      sx={{
                        height,
                        borderRadius,
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: categoryColors[skill.category],
                        },
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEdit}>
          <Edit fontSize="small" sx={{ mr: 1 }} />
          Edit
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: 'error.main' }}>
          <Delete fontSize="small" sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>

      {/* Dialog */}
      <Dialog open={open} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingSkill ? 'Edit Skill' : 'Add New Skill'}
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Controller
                  name="name"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Skill Name"
                      fullWidth
                      error={!!errors.name}
                      helperText={errors.name?.message}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="level"
                  control={control}
                  defaultValue={50}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Proficiency Level (%)"
                      type="number"
                      fullWidth
                      inputProps={{ min: 0, max: 100 }}
                      error={!!errors.level}
                      helperText={errors.level?.message}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name="category"
                  control={control}
                  defaultValue="Frontend"
                  render={({ field }) => (
                    <FormControl fullWidth error={!!errors.category}>
                      <InputLabel>Category</InputLabel>
                      <Select {...field} label="Category">
                        {categories.slice(1).map((category) => (
                          <MenuItem key={category} value={category}>
                            {category}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editingSkill ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};
