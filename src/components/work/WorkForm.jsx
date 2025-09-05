import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  MenuItem,
  Select,
  Alert,
  CircularProgress,
  Chip,
  IconButton,
  Card,
  CardMedia,
  Grid,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
} from '@mui/material';
import {
  CloudUpload,
  Delete,
  Add,
  Close,
  Image as ImageIcon,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  title: yup.string().required('Title is required'),
  description: yup.string().required('Description is required'),
  technology: yup.string().required('Technology is required'),
  role: yup.string().required('Role is required'),
  branding: yup.string().required('Branding is required'),
});

const WorkForm = ({ open, onClose, onSubmit, work, loading, error }) => {
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]); // Track existing images
  const [categories, setCategories] = useState([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      description: '',
      technology: '',
      role: '',
      branding: '',
      category: '',
    },
  });

  // Reset form when work changes
  useEffect(() => {
    // fetch categories once
    (async () => {
      try {
        const res = await fetch('http://localhost:2000/categories');
        const json = await res.json();
        setCategories(Array.isArray(json?.data) ? json.data : []);
      } catch (e) {
        setCategories([]);
      }
    })();

    if (work) {
      setValue('title', work.title || '');
      setValue('description', work.description || '');
      setValue('technology', work.technology || '');
      setValue('role', work.role || '');
      setValue('branding', work.branding || '');
      setValue('category', work.category?._id || '');
      
      // Set existing images - use Cloudinary URLs directly
      if (work.thumbnails) {
        setThumbnailPreview(work.thumbnails);
      }
      if (work.image && work.image.length > 0) {
        setExistingImages(work.image);
        setImagePreviews(work.image);
      }
    } else {
      reset();
      setThumbnailFile(null);
      setThumbnailPreview(null);
      setImageFiles([]);
      setImagePreviews([]);
      setExistingImages([]);
    }
  }, [work, setValue, reset]);

  const handleThumbnailChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setThumbnailFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setThumbnailPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleImageChange = (event) => {
    const files = Array.from(event.target.files);
    setImageFiles(prev => [...prev, ...files]);
    
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreviews(prev => [...prev, e.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    // Check if we're removing an existing image or a new file
    const isExistingImage = index < existingImages.length;
    
    if (isExistingImage) {
      // Remove from existing images
      setExistingImages(prev => prev.filter((_, i) => i !== index));
    } else {
      // Remove from new files (adjust index for new files array)
      const newFileIndex = index - existingImages.length;
      setImageFiles(prev => prev.filter((_, i) => i !== newFileIndex));
    }
    
    // Always remove from previews
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const removeThumbnail = () => {
    setThumbnailFile(null);
    setThumbnailPreview(null);
  };

  const onSubmitForm = (data) => {
    const formData = new FormData();
    
    // Add text fields
    Object.keys(data).forEach(key => {
      formData.append(key, data[key]);
    });
    if (data.category) {
      formData.set('category', data.category);
    }

    // Add thumbnail
    if (thumbnailFile) {
      formData.append('thumbnails', thumbnailFile);
    }

    // Add new images only (existing images are handled by backend)
    imageFiles.forEach(file => {
      formData.append('image', file);
    });

    // Add existing images that weren't removed
    existingImages.forEach(imageUrl => {
      formData.append('existingImages', imageUrl);
    });

    onSubmit(formData);
  };

  const handleClose = () => {
    reset();
    setThumbnailFile(null);
    setThumbnailPreview(null);
    setImageFiles([]);
    setImagePreviews([]);
    setExistingImages([]);
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: { minHeight: '80vh' }
      }}
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">
            {work ? 'Edit Work' : 'Add New Work'}
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmitForm)}>
          <Grid container spacing={3}>
            {/* Title */}
            <Grid item xs={12}>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Title"
                    error={!!errors.title}
                    helperText={errors.title?.message}
                    variant="outlined"
                  />
                )}
              />
            </Grid>

            {/* Description */}
            <Grid item xs={12}>
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Description"
                    multiline
                    rows={4}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                    variant="outlined"
                  />
                )}
              />
            </Grid>

            {/* Technology */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="technology"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Technology"
                    error={!!errors.technology}
                    helperText={errors.technology?.message}
                    variant="outlined"
                  />
                )}
              />
            </Grid>

            {/* Role */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="role"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Role"
                    error={!!errors.role}
                    helperText={errors.role?.message}
                    variant="outlined"
                  />
                )}
              />
            </Grid>

            {/* Branding */}
            <Grid item xs={12}>
              <Controller
                name="branding"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label="Branding"
                    error={!!errors.branding}
                    helperText={errors.branding?.message}
                    variant="outlined"
                  />
                )}
              />
            </Grid>

            {/* Category */}
            <Grid item xs={12} sm={6}>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel id="category-label">Category</InputLabel>
                    <Select
                      labelId="category-label"
                      label="Category"
                      value={field.value}
                      onChange={field.onChange}
                    >
                      <MenuItem value="">
                        <em>Select category</em>
                      </MenuItem>
                      {categories.map((c) => (
                        <MenuItem key={c._id} value={c._id}>{c.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />
            </Grid>

            {/* Thumbnail Upload */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Thumbnail Image
              </Typography>
              <FormControl fullWidth>
                <InputLabel>Thumbnail</InputLabel>
                <OutlinedInput
                  type="file"
                  inputProps={{ accept: 'image/*' }}
                  onChange={handleThumbnailChange}
                  startAdornment={
                    <InputAdornment position="start">
                      <CloudUpload />
                    </InputAdornment>
                  }
                />
              </FormControl>
              
              {thumbnailPreview && (
                <Box mt={2}>
                  <Card sx={{ maxWidth: 200 }}>
                    <CardMedia
                      component="img"
                      height="120"
                      image={thumbnailPreview}
                      alt="Thumbnail preview"
                    />
                    <Box display="flex" justifyContent="center" p={1}>
                      <Button
                        size="small"
                        color="error"
                        startIcon={<Delete />}
                        onClick={removeThumbnail}
                      >
                        Remove
                      </Button>
                    </Box>
                  </Card>
                </Box>
              )}
            </Grid>

            {/* Images Upload */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Project Images
              </Typography>
              <FormControl fullWidth>
                <InputLabel>Images</InputLabel>
                <OutlinedInput
                  type="file"
                  inputProps={{ accept: 'image/*', multiple: true }}
                  onChange={handleImageChange}
                  startAdornment={
                    <InputAdornment position="start">
                      <ImageIcon />
                    </InputAdornment>
                  }
                />
              </FormControl>
              
              {imagePreviews.length > 0 && (
                <Box mt={2}>
                  <Grid container spacing={2}>
                    {imagePreviews.map((preview, index) => (
                      <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card>
                          <CardMedia
                            component="img"
                            height="120"
                            image={preview}
                            alt={`Preview ${index + 1}`}
                          />
                          <Box display="flex" justifyContent="center" p={1}>
                            <Button
                              size="small"
                              color="error"
                              startIcon={<Delete />}
                              onClick={() => removeImage(index)}
                            >
                              Remove
                            </Button>
                          </Box>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit(onSubmitForm)}
          variant="contained"
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} /> : null}
        >
          {loading ? 'Saving...' : (work ? 'Update' : 'Create')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default WorkForm;
