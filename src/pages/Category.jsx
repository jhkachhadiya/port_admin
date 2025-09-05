import React, { useEffect, useState } from 'react';
import { categoriesApi } from '../services/api';
import { 
  Box, Container, Typography, Grid, Card, CardContent, CardActions,
  TextField, Button, IconButton, Snackbar, Alert
} from '@mui/material';
import { Delete, Edit, Save } from '@mui/icons-material';

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [editing, setEditing] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const load = async () => {
    const res = await categoriesApi.getAll();
    setCategories(res.data?.data || []);
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    if (!name.trim()) return;
    await categoriesApi.create({ name });
    setName('');
    await load();
    setSnackbar({ open: true, message: 'Category created', severity: 'success' });
  };

  const startEdit = (cat) => {
    setEditing(cat._id);
  };

  const saveEdit = async (id, newName) => {
    await categoriesApi.update(id, { name: newName });
    setEditing(null);
    await load();
    setSnackbar({ open: true, message: 'Category updated', severity: 'success' });
  };

  const remove = async (id) => {
    await categoriesApi.delete(id);
    await load();
    setSnackbar({ open: true, message: 'Category deleted', severity: 'success' });
  };

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Project Categories</Typography>

      <Box display="flex" gap={2} sx={{ mb: 3 }}>
        <TextField 
          label="New category name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          fullWidth
        />
        <Button variant="contained" onClick={create}>Add</Button>
      </Box>

      <Grid container spacing={2}>
        {categories.map((cat) => (
          <Grid item xs={12} key={cat._id}>
            <Card>
              <CardContent>
                {editing === cat._id ? (
                  <Box display="flex" gap={1}>
                    <TextField defaultValue={cat.name} onBlur={(e) => saveEdit(cat._id, e.target.value)} autoFocus fullWidth />
                    <IconButton color="primary" onClick={() => setEditing(null)}>
                      <Save />
                    </IconButton>
                  </Box>
                ) : (
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography>{cat.name}</Typography>
                    <Box>
                      <IconButton onClick={() => startEdit(cat)}>
                        <Edit />
                      </IconButton>
                      <IconButton color="error" onClick={() => remove(cat._id)}>
                        <Delete />
                      </IconButton>
                    </Box>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default CategoryPage;

