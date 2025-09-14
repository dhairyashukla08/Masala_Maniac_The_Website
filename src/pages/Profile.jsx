import React, { useContext, useState } from 'react';
import { ThemeContext } from '../components/context/ThemeContext';
import { Box, Typography, Card, CardContent, Button, Avatar, Modal, TextField, IconButton, FormControl, FormControlLabel, Checkbox, LinearProgress } from '@mui/material';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import UploadIcon from '@mui/icons-material/CloudUpload';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const Profile = () => {
  const { theme } = useContext(ThemeContext);

  // Theme-aware colors matching Home.jsx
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
      sectionBg: '#ffffff',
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
      sectionBg: '#1f2937',
    },
  };

  const themeColors = colors[theme];

  // User state for profile data
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 987 654 3210',
    address: '123 Spice Lane, Flavor Town, India',
    profilePicture: 'https://picsum.photos/id/64/200/200',
    orderHistory: [
      { id: 1, date: '2025-09-10', items: 'Butter Chicken, Naan', total: '₹800' },
      { id: 2, date: '2025-09-05', items: 'Paneer Tikka, Biryani', total: '₹1200' },
    ],
    preferences: { vegetarian: false, vegan: false, spicy: true },
    loyaltyPoints: 150,
    favoriteItems: [
      { id: 1, name: 'Butter Chicken', image: 'https://picsum.photos/id/10/300/200?food' },
      { id: 2, name: 'Paneer Tikka', image: 'https://picsum.photos/id/20/300/200?food' },
    ],
  });

  // Modal state
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    preferences: { ...user.preferences },
    profilePicture: user.profilePicture,
  });
  const [errors, setErrors] = useState({});

  // Rewards catalog data
  const rewardsCatalog = [
    { id: 1, name: 'Free Dessert', points: 500, image: 'https://picsum.photos/id/30/300/200?food' },
    { id: 2, name: '10% Off Next Order', points: 300, image: 'https://picsum.photos/id/40/300/200?food' },
    { id: 3, name: 'Free Appetizer', points: 400, image: 'https://picsum.photos/id/50/300/200?food' },
  ];

  // Personalized recommendations based on preferences and order history
  const getRecommendations = () => {
    const allDishes = [
      { id: 3, name: 'Spicy Chicken Curry', image: 'https://picsum.photos/id/30/300/200?food', tags: ['spicy'] },
      { id: 4, name: 'Vegetarian Biryani', image: 'https://picsum.photos/id/40/300/200?food', tags: ['vegetarian'] },
      { id: 5, name: 'Vegan Palak Paneer', image: 'https://picsum.photos/id/50/300/200?food', tags: ['vegan', 'spicy'] },
      { id: 6, name: 'Masala Dosa', image: 'https://picsum.photos/id/60/300/200?food', tags: ['vegetarian'] },
    ];

    // Filter dishes based on user preferences
    return allDishes.filter((dish) => {
      const userPrefs = Object.keys(user.preferences).filter((key) => user.preferences[key]);
      if (userPrefs.length === 0) {
        // If no preferences, recommend based on order history
        return user.orderHistory.some((order) => order.items.includes(dish.name.split(' ')[0]));
      }
      return userPrefs.some((pref) => dish.tags.includes(pref));
    });
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      preferences: { ...user.preferences },
      profilePicture: user.profilePicture,
    });
    setErrors({});
    setOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePreferenceChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, [name]: checked },
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, profilePicture: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      setUser((prev) => ({ ...prev, ...formData }));
      handleClose();
    }
  };

  const handleSignOut = () => {
    console.log('User signed out');
  };

  const handleRedeemReward = (reward) => {
    if (user.loyaltyPoints >= reward.points) {
      setUser((prev) => ({
        ...prev,
        loyaltyPoints: prev.loyaltyPoints - reward.points,
      }));
      console.log(`Redeemed ${reward.name}`);
    }
  };

  // Animation variants for letter-by-letter effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  // Split welcome text into characters
  const welcomeText = `Welcome, ${user.name}!`;
  const welcomeTextArray = welcomeText.split('');

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: themeColors.background,
        py: 12,
        px: { xs: 2, md: 4 },
      }}
    >
      {/* Profile Header Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        sx={{ maxWidth: '1200px', mx: 'auto', textAlign: 'center' }}
      >
        <Typography
          variant="h3"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            mb: 4,
            fontSize: { xs: '2.5rem', md: '3rem' },
            letterSpacing: '-0.025em',
            display: 'inline-flex',
          }}
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {welcomeTextArray.map((char, index) => (
            <motion.span key={index} variants={letterVariants}>
              {char}
            </motion.span>
          ))}
        </Typography>
      </motion.section>

      {/* Profile Details Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Card
            sx={{
              borderRadius: '16px',
              background: themeColors.cardBackground,
              border: `1px solid ${themeColors.cardBorder}`,
              boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
              '&:hover': {
                boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                borderColor: themeColors.accent,
              },
              p: 4,
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'center', md: 'flex-start' },
              gap: 4,
            }}
          >
            <Avatar
              src={user.profilePicture}
              alt={user.name}
              sx={{
                width: { xs: 100, md: 150 },
                height: { xs: 100, md: 150 },
                border: `2px solid ${themeColors.accent}`,
              }}
              onError={(e) => (e.target.src = 'https://picsum.photos/200/200')}
            />
            <CardContent sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 'bold',
                  color: themeColors.heading,
                  mb: 2,
                }}
              >
                {user.name}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                  mb: 1,
                }}
              >
                Email: {user.email}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                  mb: 1,
                }}
              >
                Phone: {user.phone}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                  mb: 1,
                }}
              >
                Address: {user.address}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                  mb: 3,
                }}
              >
                Dietary Preferences: {Object.keys(user.preferences)
                  .filter((key) => user.preferences[key])
                  .map((key) => key.charAt(0).toUpperCase() + key.slice(1))
                  .join(', ') || 'None'}
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="contained"
                    onClick={handleOpen}
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 'bold',
                      backgroundColor: themeColors.buttonBg,
                      color: themeColors.heading,
                      px: 4,
                      py: 1.5,
                      borderRadius: '50px',
                      fontSize: '1rem',
                      boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                      '&:hover': {
                        backgroundColor: themeColors.buttonHover,
                        boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                      },
                    }}
                  >
                    Edit Profile
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outlined"
                    onClick={handleSignOut}
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 'bold',
                      color: themeColors.accent,
                      borderColor: themeColors.accent,
                      px: 4,
                      py: 1.5,
                      borderRadius: '50px',
                      fontSize: '1rem',
                      '&:hover': {
                        backgroundColor: themeColors.cardBorder,
                        borderColor: themeColors.buttonHover,
                        color: themeColors.buttonHover,
                      },
                    }}
                  >
                    <ExitToAppIcon sx={{ mr: 1 }} />
                    Sign Out
                  </Button>
                </motion.div>
              </Box>
            </CardContent>
          </Card>
        </motion.div>
      </Box>

      {/* Edit Profile Modal */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="edit-profile-modal"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Box
          sx={{
            width: { xs: '90%', sm: '500px' },
            bgcolor: themeColors.cardBackground,
            borderRadius: '16px',
            border: `1px solid ${themeColors.cardBorder}`,
            boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
            p: 4,
            position: 'relative',
          }}
        >
          <IconButton
            onClick={handleClose}
            sx={{ position: 'absolute', top: 8, right: 8, color: themeColors.body }}
          >
            <CloseIcon />
          </IconButton>
          <Typography
            id="edit-profile-modal"
            variant="h5"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 'bold',
              color: themeColors.heading,
              mb: 3,
              textAlign: 'center',
            }}
          >
            Edit Profile
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <Avatar
                src={formData.profilePicture}
                alt={formData.name}
                sx={{ width: 80, height: 80, border: `2px solid ${themeColors.accent}` }}
              />
            </Box>
            <Button
              variant="outlined"
              component="label"
              startIcon={<UploadIcon />}
              sx={{
                fontFamily: "'Poppins', sans-serif",
                color: themeColors.accent,
                borderColor: themeColors.accent,
                mb: 2,
                '&:hover': {
                  backgroundColor: themeColors.cardBorder,
                  borderColor: themeColors.buttonHover,
                  color: themeColors.buttonHover,
                },
              }}
            >
              Upload New Picture
              <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
            </Button>
            <TextField
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
              error={!!errors.name}
              helperText={errors.name}
              sx={{
                '& .MuiInputLabel-root': {
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: themeColors.cardBorder },
                  '&:hover fieldset': { borderColor: themeColors.accent },
                  '&.Mui-focused fieldset': { borderColor: themeColors.accent },
                  color: themeColors.heading,
                  fontFamily: "'Inter', sans-serif",
                },
              }}
            />
            <TextField
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
              error={!!errors.email}
              helperText={errors.email}
              sx={{
                '& .MuiInputLabel-root': {
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: themeColors.cardBorder },
                  '&:hover fieldset': { borderColor: themeColors.accent },
                  '&.Mui-focused fieldset': { borderColor: themeColors.accent },
                  color: themeColors.heading,
                  fontFamily: "'Inter', sans-serif",
                },
              }}
            />
            <TextField
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
              error={!!errors.phone}
              helperText={errors.phone}
              sx={{
                '& .MuiInputLabel-root': {
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: themeColors.cardBorder },
                  '&:hover fieldset': { borderColor: themeColors.accent },
                  '&.Mui-focused fieldset': { borderColor: themeColors.accent },
                  color: themeColors.heading,
                  fontFamily: "'Inter', sans-serif",
                },
              }}
            />
            <TextField
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              fullWidth
              variant="outlined"
              multiline
              rows={3}
              error={!!errors.address}
              helperText={errors.address}
              sx={{
                '& .MuiInputLabel-root': {
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: themeColors.cardBorder },
                  '&:hover fieldset': { borderColor: themeColors.accent },
                  '&.Mui-focused fieldset': { borderColor: themeColors.accent },
                  color: themeColors.heading,
                  fontFamily: "'Inter', sans-serif",
                },
              }}
            />
            <FormControl component="fieldset">
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  color: themeColors.heading,
                  mb: 1,
                }}
              >
                Dietary Preferences
              </Typography>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.preferences.vegetarian}
                    onChange={handlePreferenceChange}
                    name="vegetarian"
                    sx={{ color: themeColors.body, '&.Mui-checked': { color: themeColors.accent } }}
                  />
                }
                label="Vegetarian"
                sx={{ fontFamily: "'Inter', sans-serif", color: themeColors.body }}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.preferences.vegan}
                    onChange={handlePreferenceChange}
                    name="vegan"
                    sx={{ color: themeColors.body, '&.Mui-checked': { color: themeColors.accent } }}
                  />
                }
                label="Vegan"
                sx={{ fontFamily: "'Inter', sans-serif", color: themeColors.body }}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.preferences.spicy}
                    onChange={handlePreferenceChange}
                    name="spicy"
                    sx={{ color: themeColors.body, '&.Mui-checked': { color: themeColors.accent } }}
                  />
                }
                label="Spicy"
                sx={{ fontFamily: "'Inter', sans-serif", color: themeColors.body }}
              />
            </FormControl>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="contained"
                  onClick={handleSave}
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 'bold',
                    backgroundColor: themeColors.buttonBg,
                    color: themeColors.heading,
                    px: 4,
                    py: 1.5,
                    borderRadius: '50px',
                    fontSize: '1rem',
                    boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                    '&:hover': {
                      backgroundColor: themeColors.buttonHover,
                      boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                    },
                  }}
                >
                  Save Changes
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outlined"
                  onClick={handleClose}
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 'bold',
                    color: themeColors.accent,
                    borderColor: themeColors.accent,
                    px: 4,
                    py: 1.5,
                    borderRadius: '50px',
                    fontSize: '1rem',
                    '&:hover': {
                      backgroundColor: themeColors.cardBorder,
                      borderColor: themeColors.buttonHover,
                      color: themeColors.buttonHover,
                    },
                  }}
                >
                  Cancel
                </Button>
              </motion.div>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Loyalty Points Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, py: 8 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            textAlign: 'center',
            mb: 8,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          Loyalty Rewards
        </Typography>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Card
            sx={{
              borderRadius: '16px',
              background: themeColors.cardBackground,
              border: `1px solid ${themeColors.cardBorder}`,
              boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
              '&:hover': {
                boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                borderColor: themeColors.accent,
              },
              p: 4,
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 'bold',
                  color: themeColors.heading,
                  mb: 2,
                }}
              >
                Your Loyalty Points: {user.loyaltyPoints}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                  mb: 2,
                }}
              >
                You're {500 - user.loyaltyPoints} points away from your next reward (Free Dessert)!
              </Typography>
              <LinearProgress
                variant="determinate"
                value={(user.loyaltyPoints / 500) * 100}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: themeColors.cardBorder,
                  '& .MuiLinearProgress-bar': { backgroundColor: themeColors.accent },
                }}
              />
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} sx={{ mt: 3 }}>
                <Button
                  component={Link}
                  to="/menu"
                  variant="contained"
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 'bold',
                    backgroundColor: themeColors.buttonBg,
                    color: themeColors.heading,
                    px: 4,
                    py: 1.5,
                    borderRadius: '50px',
                    fontSize: '1rem',
                    boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                    '&:hover': {
                      backgroundColor: themeColors.buttonHover,
                      boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                    },
                  }}
                >
                  Earn More Points
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </Box>

      {/* Rewards Catalog Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, py: 8 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            textAlign: 'center',
            mb: 8,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          Rewards Catalog
        </Typography>
        <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {rewardsCatalog.map((reward, index) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card
                sx={{
                  borderRadius: '16px',
                  background: themeColors.cardBackground,
                  border: `1px solid ${themeColors.cardBorder}`,
                  boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                  '&:hover': {
                    boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                    borderColor: themeColors.accent,
                  },
                }}
              >
                <CardContent sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar
                    src={reward.image}
                    alt={reward.name}
                    sx={{ width: 60, height: 60 }}
                    onError={(e) => (e.target.src = 'https://picsum.photos/300/200')}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 'bold',
                        color: themeColors.heading,
                        mb: 1,
                      }}
                    >
                      {reward.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        color: themeColors.body,
                        mb: 2,
                      }}
                    >
                      Points Needed: {reward.points}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min((user.loyaltyPoints / reward.points) * 100, 100)}
                      sx={{
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: themeColors.cardBorder,
                        '& .MuiLinearProgress-bar': { backgroundColor: themeColors.accent },
                      }}
                    />
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} sx={{ mt: 2 }}>
                      <Button
                        variant="contained"
                        disabled={user.loyaltyPoints < reward.points}
                        onClick={() => handleRedeemReward(reward)}
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 'bold',
                          backgroundColor: themeColors.buttonBg,
                          color: themeColors.heading,
                          px: 4,
                          py: 1.5,
                          borderRadius: '50px',
                          fontSize: '1rem',
                          boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                          '&:hover': {
                            backgroundColor: themeColors.buttonHover,
                            boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                          },
                          '&:disabled': {
                            backgroundColor: themeColors.cardBorder,
                            color: themeColors.body,
                          },
                        }}
                      >
                        Redeem
                      </Button>
                    </motion.div>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      </Box>

      {/* Personalized Recommendations Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, py: 8 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            textAlign: 'center',
            mb: 8,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          Recommended for You
        </Typography>
        {getRecommendations().length > 0 ? (
          <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
            {getRecommendations().map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    borderRadius: '16px',
                    background: themeColors.cardBackground,
                    border: `1px solid ${themeColors.cardBorder}`,
                    boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                    '&:hover': {
                      boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                      borderColor: themeColors.accent,
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      src={item.image}
                      alt={item.name}
                      sx={{ width: 60, height: 60 }}
                      onError={(e) => (e.target.src = 'https://picsum.photos/300/200')}
                    />
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 'bold',
                          color: themeColors.heading,
                          mb: 1,
                        }}
                      >
                        {item.name}
                      </Typography>
                      <Button
                        component={Link}
                        to="/menu"
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          color: themeColors.accent,
                          fontWeight: 'bold',
                          textTransform: 'none',
                          '&:hover': { color: themeColors.buttonHover },
                        }}
                      >
                        Add to Cart
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        ) : (
          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.body,
              textAlign: 'center',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            No recommendations available. Update your preferences or place an order to get personalized suggestions!
          </Typography>
        )}
      </Box>

      {/* Favorite Items Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, py: 8 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            textAlign: 'center',
            mb: 8,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          Your Favorite Dishes
        </Typography>
        {user.favoriteItems.length > 0 ? (
          <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
            {user.favoriteItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    borderRadius: '16px',
                    background: themeColors.cardBackground,
                    border: `1px solid ${themeColors.cardBorder}`,
                    boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                    '&:hover': {
                      boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                      borderColor: themeColors.accent,
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      src={item.image}
                      alt={item.name}
                      sx={{ width: 60, height: 60 }}
                      onError={(e) => (e.target.src = 'https://picsum.photos/300/200')}
                    />
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 'bold',
                          color: themeColors.heading,
                          mb: 1,
                        }}
                      >
                        {item.name}
                      </Typography>
                      <Button
                        component={Link}
                        to="/menu"
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          color: themeColors.accent,
                          fontWeight: 'bold',
                          textTransform: 'none',
                          '&:hover': { color: themeColors.buttonHover },
                        }}
                      >
                        Add to Cart
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        ) : (
          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.body,
              textAlign: 'center',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            No favorite dishes yet. Explore our menu to add your favorites!
          </Typography>
        )}
      </Box>

      {/* Order History Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, py: 8 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            textAlign: 'center',
            mb: 8,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          Order History
        </Typography>
        {user.orderHistory.length > 0 ? (
          <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
            {user.orderHistory.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card
                  sx={{
                    borderRadius: '16px',
                    background: themeColors.cardBackground,
                    border: `1px solid ${themeColors.cardBorder}`,
                    boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                    '&:hover': {
                      boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                      borderColor: themeColors.accent,
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 'bold',
                        color: themeColors.heading,
                        mb: 2,
                      }}
                    >
                      Order #{order.id}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        color: themeColors.body,
                        mb: 1,
                      }}
                    >
                      Date: {order.date}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        color: themeColors.body,
                        mb: 1,
                      }}
                    >
                      Items: {order.items}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        color: themeColors.body,
                        mb: 2,
                      }}
                    >
                      Total: {order.total}
                    </Typography>
                    <Button
                      component={Link}
                      to="/menu"
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        color: themeColors.accent,
                        fontWeight: 'bold',
                        textTransform: 'none',
                        '&:hover': { color: themeColors.buttonHover },
                      }}
                    >
                      Order Again
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        ) : (
          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.body,
              textAlign: 'center',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            No orders yet. Start exploring our menu to place your first order!
          </Typography>
        )}
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 8, background: themeColors.buttonBg, textAlign: 'center' }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            mb: 4,
            fontSize: { xs: '2rem', md: '2.5rem' },
          }}
        >
          Hungry for More?
        </Typography>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            component={Link}
            to="/menu"
            variant="contained"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 'bold',
              backgroundColor: themeColors.sectionBg,
              color: themeColors.accent,
              px: 6,
              py: 2,
              borderRadius: '50px',
              fontSize: '1.1rem',
              boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
              '&:hover': {
                backgroundColor: theme === 'dark' ? '#374151' : '#e5e7eb',
                boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
              },
            }}
          >
            Explore Menu
          </Button>
        </motion.div>
      </Box>
    </Box>
  );
};

export default Profile;