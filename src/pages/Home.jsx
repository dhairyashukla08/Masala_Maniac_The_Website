import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../components/context/ThemeContext';
import { Box, Typography, Button, Card, CardMedia, CardContent } from '@mui/material';
import { motion } from 'framer-motion';

const Home = () => {
  const { theme } = useContext(ThemeContext);
  const [imageIds, setImageIds] = useState([]);
  const [timeLeft, setTimeLeft] = useState('');

  // Theme-aware colors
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
      offerBg: '#1f2937',
      offerText: '#f3f4f6',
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
      offerBg: '#f3f4f6',
      offerText: '#1f2937',
    },
  };

  const themeColors = colors[theme];

  useEffect(() => {
    const ids = [
      Math.floor(Math.random() * 1000),
      Math.floor(Math.random() * 1000),
      Math.floor(Math.random() * 1000),
    ];
    setImageIds(ids);
  }, []);

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setHours(targetDate.getHours() + 24);
    const interval = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft('Offer Ended!');
        return;
      }

      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const dishes = [
    {
      name: 'Butter Chicken',
      description: 'Creamy, rich, and mildly spiced, our signature dish.',
      image: `https://picsum.photos/id/${imageIds[0] || 10}/300/200?food`,
    },
    {
      name: 'Paneer Tikka',
      description: 'Grilled paneer with bold spices, a vegetarian delight.',
      image: `https://picsum.photos/id/${imageIds[1] || 20}/300/200?food`,
    },
    {
      name: 'Biryani',
      description: 'Fragrant rice layered with succulent meat and spices.',
      image: `https://picsum.photos/id/${imageIds[2] || 30}/300/200?food`,
    },
  ];

  const testimonials = [
    { name: 'Priya S.', quote: 'The best Indian food I’ve ever had! The flavors are authentic and unforgettable.' },
    { name: 'Rahul M.', quote: 'Masala Maniac never disappoints. Their service and food are top-notch!' },
    { name: 'Anita R.', quote: 'A cozy ambiance with delicious dishes. Highly recommend the butter chicken!' },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: themeColors.background,
        py: 12,
        px: { xs: 2, md: 4 },
      }}
    >
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Box sx={{ maxWidth: '1200px', mx: 'auto', textAlign: 'center', px: { xs: 2, md: 0 } }}>
          <Typography
            variant="h3"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 'bold',
              color: themeColors.heading,
              mb: 4,
              fontSize: { xs: '2.5rem', md: '4rem' },
              letterSpacing: '-0.025em',
            }}
          >
            Welcome to <span style={{ color: themeColors.accent }}>Masala Maniac</span>
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.body,
              mb: 6,
              maxWidth: '800px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            Indulge in the vibrant flavors of authentic Indian cuisine at Masala Maniac. From sizzling tandoori to creamy curries, every dish is crafted with fresh ingredients and a passion for taste. Join us for an unforgettable dining experience!
          </Typography>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              component={Link}
              to="/menu"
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
              Order Now!
            </Button>
          </motion.div>
        </Box>
      </motion.section>

      {/* Featured Dishes Section */}
      <Box sx={{ py: 16, background: themeColors.sectionBg }}>
        <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 } }}>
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
            Our Signature Dishes
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 4 }}>
            {dishes.map((dish, index) => (
              <motion.div
                key={index}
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
                  <CardMedia
                    component="img"
                    sx={{ height: 200, objectFit: 'cover', borderRadius: '16px 16px 0 0' }}
                    image={dish.image}
                    alt={dish.name}
                    onError={(e) => (e.target.src = 'https://picsum.photos/300/200')}
                  />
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
                      {dish.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        color: themeColors.body,
                        mb: 2,
                      }}
                    >
                      {dish.description}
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
                      Order Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Special Offers Section */}
      <Box sx={{ py: 8, background: themeColors.offerBg, color: themeColors.offerText }}>
        <Box sx={{ maxWidth: '1200px', mx: 'auto', textAlign: 'center', px: { xs: 2, md: 0 } }}>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 'bold',
              color: themeColors.offerText,
              mb: 4,
              fontSize: { xs: '2rem', md: '2.5rem' },
            }}
          >
            Limited Time Offer
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.offerText,
              mb: 6,
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            Enjoy 20% off on all tandoori dishes this week only! Don’t miss out on the sizzling flavors.
          </Typography>
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Typography
              variant="h5"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 'bold',
                color: themeColors.accent,
                mb: 6,
              }}
            >
              Time Left: {timeLeft}
            </Typography>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              component={Link}
              to="/menu"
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
              Claim Offer Now!
            </Button>
          </motion.div>
        </Box>
      </Box>

      {/* Our Story Section */}
      <Box sx={{ py: 8, background: themeColors.sectionBg }}>
        <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, display: { xs: 'block', md: 'flex' }, gap: 4, alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            sx={{ flex: 1, mb: { xs: 4, md: 0 } }}
          >
            <CardMedia
              component="img"
              sx={{ height: 300, objectFit: 'cover', borderRadius: '16px', boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})` }}
              image="https://picsum.photos/id/50/600/400?food"
              alt="Our Story"
              onError={(e) => (e.target.src = 'https://picsum.photos/600/400')}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            sx={{ flex: 1 }}
          >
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
              Our Story
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontFamily: "'Inter', sans-serif",
                color: themeColors.body,
                fontSize: { xs: '0.9rem', md: '1rem' },
                lineHeight: 1.6,
              }}
            >
              Founded with a passion for authentic Indian flavors, Masala Maniac brings the essence of India to your plate. Our chefs blend traditional recipes with modern techniques, using the freshest ingredients to create dishes that tell a story of culture, spice, and love. Join us to experience the warmth of our hospitality and the magic of our cuisine.
            </Typography>
          </motion.div>
        </Box>
      </Box>

      {/* Testimonials Section */}
      <Box sx={{ py: 16, background: theme === 'dark' ? '#374151' : '#f9fafb' }}>
        <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 } }}>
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
            What Our Customers Say
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 4 }}>
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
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
                      variant="body2"
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        color: themeColors.body,
                        fontStyle: 'italic',
                        mb: 2,
                      }}
                    >
                      "{testimonial.quote}"
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 'bold',
                        color: themeColors.heading,
                      }}
                    >
                      {testimonial.name}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Location Map Section */}
      <Box sx={{ py: 8, background: themeColors.sectionBg }}>
        <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, textAlign: 'center' }}>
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
            Visit Us
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.body,
              mb: 6,
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            Find us in the heart of the city, ready to serve you the best Indian cuisine. Drop by for a meal or contact us to reserve your table!
          </Typography>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card
              sx={{
                maxWidth: 400,
                mx: 'auto',
                p: 4,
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
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 'bold',
                  color: themeColors.heading,
                  mb: 2,
                }}
              >
                Masala Maniac
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                  mb: 1,
                }}
              >
                123 Spice Lane, Flavor Town, India
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                  mb: 1,
                }}
              >
                Phone: +91 123 456 7890
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Inter', sans-serif",
                  color: themeColors.body,
                  mb: 2,
                }}
              >
                Open: Mon-Sun, 11 AM - 10 PM
              </Typography>
              <Button
                component={Link}
                to="/contact"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  color: themeColors.accent,
                  fontWeight: 'bold',
                  textTransform: 'none',
                  '&:hover': { color: themeColors.buttonHover },
                }}
              >
                Get Directions
              </Button>
            </Card>
          </motion.div>
        </Box>
      </Box>

      {/* Reservation CTA Section */}
      <Box sx={{ py: 8, background: themeColors.buttonBg }}>
        <Box sx={{ maxWidth: '1200px', mx: 'auto', textAlign: 'center', px: { xs: 2, md: 0 } }}>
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
            Ready to Savor the Flavors?
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.heading,
              mb: 6,
              maxWidth: '600px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            Book a table today or explore our full menu to experience the magic of Masala Maniac.
          </Typography>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              component={Link}
              to="/contact"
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
              Reserve a Table
            </Button>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
};

export default Home;