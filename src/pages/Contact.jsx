import React, { useContext, useState, useEffect } from 'react';
import { ThemeContext } from '../components/context/ThemeContext';
import Layout from '../components/layouts/Layout';
import { Box, Typography, TextField, Button } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import HelpCenterIcon from '@mui/icons-material/HelpCenter';
import EmailIcon from '@mui/icons-material/Email';
import CallIcon from '@mui/icons-material/Call';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const Contact = () => {
  const { theme } = useContext(ThemeContext);

  // State for contact form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // State for random quote
  const [currentQuote, setCurrentQuote] = useState(0);
  const quotes = [
    "Food is our common ground, a universal experience. – James Beard",
    "Life is a combination of magic and masala. – Unknown",
    "Good food is the foundation of genuine happiness. – Auguste Escoffier",
    "Let food be thy medicine and medicine be thy food. – Hippocrates",
    "The secret ingredient is always love. – Unknown",
  ];

  // Change quote every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Theme-aware colors
  const colors = {
    light: {
      background: 'linear-gradient(to bottom, #f3f4f6, #e5e7eb)',
      heading: '#1f2937',
      body: '#4b5563',
      inputBorder: '#d1d5db',
      buttonBg: '#facc15',
      buttonHover: '#f59e0b',
      icon: '#facc15',
    },
    dark: {
      background: 'linear-gradient(to bottom, #1f2937, #111827)',
      heading: '#f3f4f6',
      body: '#9ca3af',
      inputBorder: '#4b5563',
      buttonBg: '#facc15',
      buttonHover: '#eab308',
      icon: '#facc15',
    },
  };

  const themeColors = colors[theme];

  return (
    
      <Box
        sx={{
          minHeight: '100vh',
          background: themeColors.background,
          py: 12,
          px: { xs: 2, md: 4 },
        }}
      >
        {/* Introductory Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <Box sx={{ maxWidth: '800px', mx: 'auto', mb: 10, textAlign: 'center' }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 'bold',
                color: themeColors.heading,
                mb: 2,
                fontSize: { xs: '2rem', md: '3rem' },
              }}
            >
              Feel Free to Contact Us!!!
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontFamily: "'Inter', sans-serif",
                color: themeColors.body,
                fontSize: { xs: '0.9rem', md: '1rem' },
              }}
            >
              Craving a taste of Rajasthan? Look no further than Masala Maniac! We offer a vibrant explosion of flavors in a fast-paced setting, serving up authentic Indian street food. Imagine crispy pakoras, steaming dosas, and flavorful rolls. We use fresh ingredients and traditional methods for a burst of authenticity. Our friendly staff is here to guide you through the menu. Visit us at Banswara or call us at 8107564895 to experience the essence of Indian street food in a modern and inviting atmosphere.
            </Typography>
          </Box>
        </motion.div>

        {/* Send Us a Message Section */}
        <Box
          sx={{
            maxWidth: '1200px',
            mx: 'auto',
            mb: 10,
            px: { xs: 2, md: 0 },
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            alignItems: 'flex-start',
          }}
        >
          {/* Contact Form (Left) */}
          <Box sx={{ flex: 1, maxWidth: { xs: '100%', md: '600px' } }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 'bold',
                color: themeColors.heading,
                textAlign: 'center',
                mb: 4,
              }}
            >
              Send Us a Message
            </Typography>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                }}
                component="form"
                noValidate
                autoComplete="off"
              >
                <TextField
                  label="Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  variant="outlined"
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '8px',
                      '& fieldset': {
                        borderColor: themeColors.inputBorder,
                      },
                      '&:hover fieldset': {
                        borderColor: themeColors.icon,
                      },
                    },
                    '& .MuiInputLabel-root': {
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.body,
                    },
                  }}
                  InputProps={{
                    sx: {
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.heading,
                    },
                  }}
                  aria-label="Your name"
                />
                <TextField
                  label="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  variant="outlined"
                  fullWidth
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '8px',
                      '& fieldset': {
                        borderColor: themeColors.inputBorder,
                      },
                      '&:hover fieldset': {
                        borderColor: themeColors.icon,
                      },
                    },
                    '& .MuiInputLabel-root': {
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.body,
                    },
                  }}
                  InputProps={{
                    sx: {
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.heading,
                    },
                  }}
                  aria-label="Your email address"
                />
                <TextField
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  variant="outlined"
                  fullWidth
                  multiline
                  rows={4}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '8px',
                      '& fieldset': {
                        borderColor: themeColors.inputBorder,
                      },
                      '&:hover fieldset': {
                        borderColor: themeColors.icon,
                      },
                    },
                    '& .MuiInputLabel-root': {
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.body,
                    },
                  }}
                  InputProps={{
                    sx: {
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.heading,
                    },
                  }}
                  aria-label="Your message"
                />
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="contained"
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 'bold',
                      fontSize: '1.1rem',
                      backgroundColor: themeColors.buttonBg,
                      color: themeColors.heading,
                      px: 4,
                      py: 1.5,
                      borderRadius: '50px',
                      boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                      '&:hover': {
                        backgroundColor: themeColors.buttonHover,
                        boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                      },
                    }}
                    aria-label="Submit contact form"
                  >
                    Send Message
                  </Button>
                </motion.div>
              </Box>
            </motion.div>
          </Box>

          {/* Company Details and Quote (Right) */}
          <Box sx={{ flex: 1, maxWidth: { xs: '100%', md: '500px' }, mt: { xs: 4, md: 8 } }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 'bold',
                color: themeColors.heading,
                textAlign: 'center',
                mb: 4,
              }}
            >
              Company Details
            </Typography>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
                {[
                  {
                    icon: <EmailIcon sx={{ color: themeColors.icon, fontSize: 24 }} />,
                    detail: 'help@foodietraveller.com',
                    label: 'Email',
                  },
                  {
                    icon: <HelpCenterIcon sx={{ color: themeColors.icon, fontSize: 24 }} />,
                    detail: '+91-1800856491',
                    label: 'Support Phone',
                  },
                  {
                    icon: <CallIcon sx={{ color: themeColors.icon, fontSize: 24 }} />,
                    detail: '+91-9874561230',
                    label: 'Alternate Phone',
                  },
                  {
                    icon: <LocationOnIcon sx={{ color: themeColors.icon, fontSize: 24 }} />,
                    detail: 'Masala Maniac, Banswara, Rajasthan, India',
                    label: 'Address',
                  },
                ].map((item, index) => (
                  <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {item.icon}
                    <Typography
                      variant="body1"
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        color: themeColors.body,
                      }}
                    >
                      {item.detail}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Typography
                variant="h5"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 'bold',
                  color: themeColors.heading,
                  textAlign: 'center',
                  mb: 2,
                }}
              >
                Food for Thought
              </Typography>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuote}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: "'Inter', sans-serif",
                      fontStyle: 'italic',
                      color: themeColors.body,
                      textAlign: 'center',
                    }}
                  >
                    "{quotes[currentQuote]}"
                  </Typography>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </Box>
        </Box>
      </Box>
    
  );
};

export default Contact;