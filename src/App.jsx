import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { theme } from './theme/theme.js';
import { AuthProvider } from './context/AuthContext.jsx';
import { PrivateRoute } from './components/PrivateRoute.jsx';
import { AdminLayout } from './layouts/AdminLayout.jsx';
import { Login } from './pages/Login.jsx';
import { Dashboard } from './pages/SimpleDashboard.jsx';
import { Projects } from './pages/Projects.jsx';
import { Skills } from './pages/Skills.jsx';
import { Messages } from './pages/Messages.jsx';
import { Profile } from './pages/Profile.jsx';
import CategoryPage from './pages/Category.jsx';

const App = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={
            <PrivateRoute>
              <AdminLayout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/project-categories" element={<CategoryPage />} />
                  <Route path="/skills" element={<Skills />} />
                  <Route path="/messages" element={<Messages />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </AdminLayout>
            </PrivateRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
