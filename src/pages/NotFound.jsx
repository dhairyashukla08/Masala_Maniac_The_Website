import React, { useContext } from 'react';
import { ThemeContext } from '../components/context/ThemeContext';
import { Box, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const NotFound = () => {
  const { theme } = useContext(ThemeContext);

  // Theme-aware colors matching Profile.jsx
  const colors = {
    light: {
      background: 'linear-gradient(to bottom, #f3f4f6, #e5e7eb)',
      heading: '#1f2937',
      body: '#4b5563',
      cardBackground: 'rgba(255, 255, 255, 0.9)',
      cardBorder: 'rgba(250, 204, 21, 0.2)',
      buttonBg: '#facc15',
      buttonHover: '#f59e0b',
      accent: '#facc15',
    },
    dark: {
      background: 'linear-gradient(to bottom, #1f2937, #111827)',
      heading: '#f3f4f6',
      body: '#9ca3af',
      cardBackground: 'rgba(31, 41, 55, 0.9)',
      cardBorder: 'rgba(250, 204, 21, 0.5)',
      buttonBg: '#facc15',
      buttonHover: '#eab308',
      accent: '#facc15',
    },
  };

  const themeColors = colors[theme];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: themeColors.background,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 12,
        px: { xs: 2, md: 4 },
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Typography
          variant="h1"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            fontSize: { xs: '4rem', md: '6rem' },
            mb: 2,
            textAlign: 'center',
          }}
        >
          404
        </Typography>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            mb: 4,
            fontSize: { xs: '1.5rem', md: '2rem' },
            textAlign: 'center',
          }}
        >
          Page Not Found
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontFamily: "'Inter', sans-serif",
            color: themeColors.body,
            mb: 4,
            textAlign: 'center',
            fontSize: { xs: '1rem', md: '1.25rem' },
          }}
        >
          Oops! The page you're looking for doesn't exist. Let's get you back to the menu.
        </Typography>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            component={Link}
            to="/"
            variant="contained"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 'bold',
              backgroundColor: themeColors.buttonBg,
              color: themeColors.heading,
              px: 6,
              py: 2,
              borderRadius: '50px',
              fontSize: '1.1rem',
              boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
              '&:hover': {
                backgroundColor: themeColors.buttonHover,
                boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
              },
            }}
          >
            Back to Home
          </Button>
        </motion.div>
      </motion.div>
    </Box>
  );
};

export default NotFound;