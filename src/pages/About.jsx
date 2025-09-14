import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../components/context/ThemeContext';
import { Box, Typography, Button, Card, CardContent, CardMedia } from '@mui/material';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Placeholder data for signature dishes
const signatureDishes = [
  { name: 'Crispy Pakoras', image: 'https://picsum.photos/id/101/400/300?food', description: 'Golden, crispy pakoras bursting with flavor.' },
  { name: 'Steaming Dosa', image: 'https://picsum.photos/id/102/400/300?food', description: 'Thin, crispy dosa served with tangy chutneys.' },
  { name: 'Bhelpuri', image: 'https://picsum.photos/id/103/400/300?food', description: 'A tangy, crunchy street food delight.' },
  { name: 'Kathi Roll', image: 'https://picsum.photos/id/104/400/300?food', description: 'Hearty, flavorful roll packed with spices.' },
];

// Expanded timeline data
const timelineEvents = [
  { year: '2015', title: 'Founded Masala Maniac', description: 'Launched in the heart of Rajasthan, bringing authentic street food to life with passion and flavor.', image: 'https://picsum.photos/id/105/200/150?food' },
  { year: '2017', title: 'First Award Win', description: 'Received the "Best Street Food Experience" award for our vibrant menu and authentic flavors.', image: 'https://picsum.photos/id/106/200/150?food' },
  { year: '2018', title: 'Expanded Menu', description: 'Introduced regional specialties like kathi rolls and chaat, delighting food lovers across the city.', image: 'https://picsum.photos/id/107/200/150?food' },
  { year: '2020', title: 'Community Outreach', description: 'Started a program to support local farmers, sourcing fresh ingredients directly from Rajasthan’s fields.', image: 'https://picsum.photos/id/108/200/150?food' },
  { year: '2023', title: 'Modernized Ambiance', description: 'Revamped our restaurant with a sleek, modern design to enhance the dining experience.', image: 'https://picsum.photos/id/109/200/150?food' },
];

// Testimonials data
const testimonials = [
  { name: 'Priya Sharma', quote: 'The best pakoras I’ve ever had! The ambiance is vibrant and welcoming.', rating: 5 },
  { name: 'Rahul Mehta', quote: 'Masala Maniac’s dosas are a game-changer. Highly recommend!', rating: 4 },
  { name: 'Anita Kapoor', quote: 'A true taste of Rajasthan in every bite. Love the kathi rolls!', rating: 5 },
  { name: 'Vikram Singh', quote: 'The staff’s hospitality and the food’s authenticity make this place a gem.', rating: 5 },
];

// Chef spotlight data
const chefs = [
  { name: 'Chef Arjun Patel', role: 'Head Chef', bio: 'With 15 years of experience, Arjun brings the soul of Rajasthan’s street food to every dish.', image: 'https://picsum.photos/id/110/200/200?portrait' },
  { name: 'Chef Neha Gupta', role: 'Pastry Chef', bio: 'Neha’s innovative desserts blend traditional Indian sweets with modern flair.', image: 'https://picsum.photos/id/111/200/200?portrait' },
  { name: 'Chef Rohan Desai', role: 'Sous Chef', bio: 'Rohan’s expertise in spices ensures every bite is a burst of authentic flavor.', image: 'https://picsum.photos/id/112/200/200?portrait' },
];

// Stats data
const stats = [
  { label: 'Dishes Served', value: 150, suffix: '+' },
  { label: 'Years of Experience', value: 10, suffix: '+' },
  { label: 'Happy Customers', value: 8000, suffix: '+' },
  { label: 'Awards Won', value: 5, suffix: '+' },
];

// Vision data
const visionPoints = [
  {
    title: 'Authenticity',
    description: 'We strive to preserve the true essence of Indian street food, delivering bold and traditional flavors in every dish.',
    icon: 'https://picsum.photos/id/113/60/60?icon',
  },
  {
    title: 'Sustainability',
    description: 'Our commitment to sourcing fresh, local ingredients supports Rajasthan’s farmers and ensures eco-friendly practices.',
    icon: 'https://picsum.photos/id/114/60/60?icon',
  },
  {
    title: 'Community',
    description: 'We foster connections through food, creating a welcoming space that celebrates culture and togetherness.',
    icon: 'https://picsum.photos/id/115/60/60?icon',
  },
];

const About = () => {
  const { theme } = useContext(ThemeContext);

  // Slider settings for testimonials and dishes
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 960, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  // Animation for stats counter
  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, delay: i * 0.2, ease: 'easeOut' },
    }),
  };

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
      timelineDotBorder: '#f3f4f6',
      timelineLine: 'rgba(250, 204, 21, 0.4)',
      timelineLineGradient: 'linear-gradient(to bottom, rgba(250, 204, 21, 0.4), rgba(250, 204, 21, 0.1))',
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
      timelineDotBorder: '#1f2937',
      timelineLine: 'rgba(250, 204, 21, 0.6)',
      timelineLineGradient: 'linear-gradient(to bottom, rgba(250, 204, 21, 0.6), rgba(250, 204, 21, 0.3))',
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
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Typography
          variant="h3"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            textAlign: 'center',
            mb: 4,
            letterSpacing: '-0.025em',
            fontSize: { xs: '2rem', md: '3rem' },
          }}
        >
          Welcome to Masala Maniac!
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontFamily: "'Inter', sans-serif",
            color: themeColors.body,
            textAlign: 'center',
            maxWidth: '800px',
            mx: 'auto',
            mb: 8,
          }}
        >
          A vibrant celebration of Indian street food, crafted with passion in the heart of Rajasthan.
        </Typography>
      </motion.div>

      {/* About Content */}
      <Box
        sx={{
          maxWidth: '1000px',
          mx: 'auto',
          mb: 10,
          p: 4,
          borderRadius: '16px',
          backdropFilter: 'blur(14px)',
          background: themeColors.cardBackground,
          border: `1px solid ${themeColors.cardBorder}`,
          boxShadow: `0 8px 32px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.heading,
              textAlign: 'justify',
              mb: 3,
              fontSize: { xs: '0.9rem', md: '1rem' },
            }}
          >
            Nestled in the vibrant heart of Rajasthan, Masala Maniac is more than a restaurant—it’s a culinary journey through India’s bustling street food markets. We specialize in authentic dishes that capture the essence of India’s diverse flavors, from crispy golden pakoras to sizzling dosas and tangy bhelpuri. Each dish is crafted with the freshest ingredients, time-honored techniques, and a passion for bringing joy to every bite.
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.heading,
              textAlign: 'justify',
              mb: 3,
              fontSize: { xs: '0.9rem', md: '1rem' },
            }}
          >
            Our mission is to create an unforgettable dining experience that blends tradition with innovation. Our passionate team, inspired by the spirit of Indian hospitality, is dedicated to guiding you through a menu that celebrates regional specialties like kathi rolls, pav bhaji, and chaat. At Masala Maniac, we believe food is a story—a story of culture, community, and connection.
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Inter', sans-serif",
              color: themeColors.heading,
              textAlign: 'justify',
              fontSize: { xs: '0.9rem', md: '1rem' },
            }}
          >
            Beyond our food, we’re committed to sustainability and community. We source ingredients from local farmers, ensuring freshness while supporting Rajasthan’s agricultural heritage. Our modern, inviting atmosphere is designed to make every visit a delightful escape, whether you’re a seasoned foodie or a curious explorer seeking a taste of India.
          </Typography>
        </motion.div>
      </Box>

      {/* Signature Dish Slider */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', mb: 10, px: { xs: 2, md: 0 } }}>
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
          Our Signature Dishes
        </Typography>
        <Slider {...sliderSettings}>
          {signatureDishes.map((dish, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              sx={{ px: 1 }}
            >
              <Card
                sx={{
                  borderRadius: '12px',
                  overflow: 'hidden',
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
                  sx={{ height: 200, objectFit: 'cover', transition: 'transform 0.3s ease' }}
                  image={dish.image}
                  alt={dish.name}
                />
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 'bold',
                      color: themeColors.heading,
                    }}
                  >
                    {dish.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.body,
                    }}
                  >
                    {dish.description}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Slider>
      </Box>

      {/* Our Vision Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', mb: 10, px: { xs: 2, md: 0 } }}>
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
          Our Vision
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
          {visionPoints.map((vision, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <Card
                sx={{
                  maxWidth: 300,
                  textAlign: 'center',
                  p: 3,
                  borderRadius: '12px',
                  background: themeColors.cardBackground,
                  border: `1px solid ${themeColors.cardBorder}`,
                  boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 8px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                    borderColor: themeColors.accent,
                  },
                }}
              >
                <img
                  src={vision.icon}
                  alt={`${vision.title} icon`}
                  style={{ width: '60px', height: '60px', margin: '0 auto 16px' }}
                  loading="lazy"
                />
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 'bold',
                    color: themeColors.heading,
                  }}
                >
                  {vision.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "'Inter', sans-serif",
                    color: themeColors.body,
                  }}
                >
                  {vision.description}
                </Typography>
              </Card>
            </motion.div>
          ))}
        </Box>
      </Box>

      {/* Improved Timeline Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', mb: 10, px: { xs: 2, md: 0 }, position: 'relative' }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 'bold',
            color: themeColors.heading,
            textAlign: 'center',
            mb: 6,
          }}
        >
          Our Culinary Journey
        </Typography>
        <Box sx={{
          position: 'relative',
          '&:before': {
            content: '""',
            position: 'absolute',
            left: { xs: '10%', sm: '50%' },
            top: 0,
            bottom: 0,
            width: '6px',
            background: themeColors.timelineLineGradient,
            transform: { xs: 'translateX(0)', sm: 'translateX(-50%)' },
            borderRadius: '4px',
          },
        }}>
          {timelineEvents.map((event, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'flex-start' },
                mb: 8,
                position: 'relative',
                justifyContent: index % 2 === 0 ? 'flex-start' : 'flex-end',
              }}
            >
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -300 : 300 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.3, ease: 'easeOut', type: 'spring', stiffness: 80 }}
                viewport={{ once: true }}
                sx={{
                  width: { xs: '100%', sm: '45%' },
                  maxWidth: '500px',
                  position: { xs: 'relative', sm: index % 2 === 0 ? 'relative' : 'relative' },
                  left: { xs: '10%', sm: index % 2 === 0 ? '0' : '55%' },
                  transform: { xs: 'translateX(20px)', sm: 'none' },
                }}
              >
                <Card
                  sx={{
                    p: 3,
                    borderRadius: '16px',
                    background: themeColors.cardBackground,
                    border: `1px solid ${themeColors.cardBorder}`,
                    boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                    '&:hover': {
                      boxShadow: `0 10px 32px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                      borderColor: themeColors.accent,
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                      <CardMedia
                        component="img"
                        sx={{ width: 120, height: 90, objectFit: 'cover', borderRadius: '8px' }}
                        image={event.image}
                        alt={`Image for ${event.title} event in ${event.year}`}
                      />
                    </motion.div>
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 'bold',
                          color: themeColors.heading,
                        }}
                      >
                        {event.year} - {event.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: "'Inter', sans-serif",
                          color: themeColors.body,
                        }}
                      >
                        {event.description}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              </motion.div>
              <Box
                sx={{
                  position: 'absolute',
                  left: { xs: '10%', sm: '50%' },
                  top: { xs: '0', sm: '24px' },
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: themeColors.accent,
                  border: `3px solid ${themeColors.timelineDotBorder}`,
                  transform: { xs: 'translateX(-50%)', sm: 'translateX(-50%)' },
                  zIndex: 1,
                  boxShadow: `0 0 10px rgba(250, 204, 21, 0.5)`,
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  left: { xs: '10%', sm: index % 2 === 0 ? '50%' : '0' },
                  top: { xs: '0', sm: '24px' },
                  width: { xs: 'calc(100% - 60px)', sm: index % 2 === 0 ? 'calc(50% - 30px)' : 'calc(50% - 30px)' },
                  height: '2px',
                  background: themeColors.timelineLine,
                  transform: { xs: 'translateX(20px)', sm: index % 2 === 0 ? 'none' : 'translateX(calc(100% + 30px))' },
                  display: { xs: 'block', sm: 'block' },
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Testimonials Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', mb: 10, px: { xs: 2, md: 0 } }}>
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
          What Our Customers Say
        </Typography>
        <Slider {...sliderSettings}>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              sx={{ px: 1 }}
            >
              <Card
                sx={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  background: themeColors.cardBackground,
                  border: `1px solid ${themeColors.cardBorder}`,
                  boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                  '&:hover': {
                    boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                    borderColor: themeColors.accent,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.body,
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
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.accent,
                    }}
                  >
                    {'★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating)}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Slider>
      </Box>

      {/* Chef Spotlight Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', mb: 10, px: { xs: 2, md: 0 } }}>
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
          Meet Our Chefs
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
          {chefs.map((chef, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card
                sx={{
                  maxWidth: 280,
                  borderRadius: '12px',
                  background: themeColors.cardBackground,
                  border: `1px solid ${themeColors.cardBorder}`,
                  boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                  '&:hover': {
                    transform: 'translateY(-4px) rotateX(5deg)',
                    boxShadow: `0 8px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                    borderColor: themeColors.accent,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  sx={{ height: 150, objectFit: 'cover', borderRadius: '12px 12px 0 0' }}
                  image={chef.image}
                  alt={chef.name}
                />
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 'bold',
                      color: themeColors.heading,
                    }}
                  >
                    {chef.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.accent,
                      mb: 1,
                    }}
                  >
                    {chef.role}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: "'Inter', sans-serif",
                      color: themeColors.body,
                    }}
                  >
                    {chef.bio}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      </Box>

      {/* Animated Statistics Section */}
      <Box sx={{ maxWidth: '1200px', mx: 'auto', mb: 10, px: { xs: 2, md: 0 } }}>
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
          Our Achievements
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={statVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Card
                sx={{
                  minWidth: 200,
                  textAlign: 'center',
                  p: 3,
                  borderRadius: '12px',
                  background: themeColors.cardBackground,
                  border: `1px solid ${themeColors.cardBorder}`,
                  boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 8px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.5 : 0.2})`,
                    borderColor: themeColors.accent,
                  },
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 'bold',
                    color: themeColors.accent,
                  }}
                >
                  {stat.value}{stat.suffix}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: "'Inter', sans-serif",
                    color: themeColors.body,
                  }}
                >
                  {stat.label}
                </Typography>
              </Card>
            </motion.div>
          ))}
        </Box>
      </Box>

      {/* CTA Section */}
      <Box sx={{ textAlign: 'center', mb: 10 }}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            variant="contained"
            component={Link}
            to="/menu"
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
            aria-label="Explore our menu"
          >
            Explore Our Menu
          </Button>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          sx={{ mt: 2 }}
        >
          <Button
            variant="outlined"
            component={Link}
            to="/contact"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 'bold',
              fontSize: '1.1rem',
              color: themeColors.accent,
              borderColor: themeColors.accent,
              px: 4,
              py: 1.5,
              borderRadius: '50px',
              boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
              '&:hover': {
                backgroundColor: `rgba(250, 204, 21, ${theme === 'dark' ? 0.1 : 0.05})`,
                borderColor: themeColors.buttonHover,
              },
            }}
            aria-label="Contact us"
          >
            Contact Us
          </Button>
        </motion.div>
      </Box>
    </Box>
  );
};

export default About;