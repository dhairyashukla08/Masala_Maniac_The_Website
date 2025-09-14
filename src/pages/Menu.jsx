// import React, { useState, useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { ThemeContext } from '../components/context/ThemeContext';
// import { Box, Card, CardContent, CardMedia, Typography, Button, Tabs, Tab, Chip } from '@mui/material';
// import { motion } from 'framer-motion';
// import { MenuList } from '../Data/data';

// const Menu = () => {
//   const { theme } = useContext(ThemeContext);
//   const [category, setCategory] = useState('all');

//   const categories = ['all', ...new Set(MenuList.map(item => item.category || 'Uncategorized'))];
//   const filteredMenu = category === 'all' ? MenuList : MenuList.filter(item => item.category === category);

//   // Theme-aware colors
//   const colors = {
//     light: {
//       background: 'linear-gradient(to bottom, #f3f4f6, #e5e7eb)',
//       heading: '#1f2937',
//       body: '#4b5563',
//       cardBackground: 'rgba(255, 255, 255, 0.9)',
//       cardBorder: 'rgba(250, 204, 21, 0.2)',
//       buttonBg: '#facc15',
//       buttonHover: '#f59e0b',
//       accent: '#facc15',
//       tabsBg: '#ffffff',
//     },
//     dark: {
//       background: 'linear-gradient(to bottom, #1f2937, #111827)',
//       heading: '#f3f4f6',
//       body: '#9ca3af',
//       cardBackground: 'rgba(31, 41, 55, 0.9)',
//       cardBorder: 'rgba(250, 204, 21, 0.5)',
//       buttonBg: '#facc15',
//       buttonHover: '#eab308',
//       accent: '#facc15',
//       tabsBg: '#1f2937',
//     },
//   };

//   const themeColors = colors[theme];

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         background: themeColors.background,
//         py: 12,
//         px: { xs: 2, md: 4 },
//       }}
//     >
//       <Typography
//         variant="h3"
//         sx={{
//           fontFamily: "'Poppins', sans-serif",
//           fontWeight: 'bold',
//           color: themeColors.heading,
//           textAlign: 'center',
//           mb: 8,
//           letterSpacing: '-0.025em',
//           fontSize: { xs: '2rem', md: '3rem' },
//         }}
//       >
//         Our Exquisite Menu
//       </Typography>
//       <Box sx={{ maxWidth: '1200px', mx: 'auto', mb: 8, px: { xs: 2, md: 0 }, display: 'flex', justifyContent: 'center' }}>
//         <Tabs
//           value={category}
//           onChange={(e, newValue) => setCategory(newValue)}
//           variant="scrollable"
//           scrollButtons="auto"
//           sx={{
//             background: themeColors.tabsBg,
//             borderRadius: '50px',
//             boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
//             px: 2,
//             py: 1,
//             '& .MuiTabs-indicator': { backgroundColor: themeColors.accent, height: '3px' },
//             '& .MuiTab-root': {
//               textTransform: 'none',
//               fontFamily: "'Poppins', sans-serif",
//               fontWeight: 'bold',
//               color: themeColors.body,
//               px: 3,
//               py: 1.5,
//               '&.Mui-selected': { color: themeColors.accent },
//               '&:hover': {
//                 color: themeColors.accent,
//                 backgroundColor: theme === 'dark' ? 'rgba(250, 204, 21, 0.1)' : 'rgba(250, 204, 21, 0.05)',
//               },
//             },
//           }}
//         >
//           {categories.map((cat, index) => (
//             <Tab
//               key={index}
//               label={cat.charAt(0).toUpperCase() + cat.slice(1)}
//               value={cat}
//             />
//           ))}
//         </Tabs>
//       </Box>
//       <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr', lg: '1fr 1fr 1fr 1fr' }, gap: 3 }}>
//         {filteredMenu.length > 0 ? (
//           filteredMenu.map((menu, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
//               whileHover={{ y: -6 }}
//               viewport={{ once: true }}
//             >
//               <Card
//                 sx={{
//                   maxWidth: 320,
//                   width: '100%',
//                   height: 460,
//                   borderRadius: '16px',
//                   background: themeColors.cardBackground,
//                   border: `1px solid ${themeColors.cardBorder}`,
//                   boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.3 : 0.1})`,
//                   transform: 'perspective(1000px) rotateX(2deg)',
//                   transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
//                   '&:hover': {
//                     boxShadow: `0 10px 32px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.2})`,
//                     transform: 'perspective(1000px) rotateX(0deg) translateY(-6px)',
//                     borderColor: themeColors.accent,
//                   },
//                 }}
//               >
//                 <Box sx={{ position: 'relative', height: 190, overflow: 'hidden' }}>
//                   <motion.div
//                     whileHover={{ scale: 1.05 }}
//                     transition={{ duration: 0.4, ease: 'easeOut' }}
//                   >
//                     <CardMedia
//                       component="img"
//                       sx={{ height: 190, objectFit: 'cover', borderRadius: '14px 14px 0 0' }}
//                       image={menu.image || `https://picsum.photos/id/${100 + index}/320/190?food`}
//                       alt={menu.name}
//                       onError={(e) => (e.target.src = 'https://picsum.photos/320/190')}
//                     />
//                   </motion.div>
//                   <Chip
//                     label={menu.category?.charAt(0).toUpperCase() + menu.category?.slice(1) || 'Uncategorized'}
//                     sx={{
//                       position: 'absolute',
//                       top: 16,
//                       left: 16,
//                       backgroundColor: themeColors.buttonBg,
//                       color: themeColors.heading,
//                       fontFamily: "'Poppins', sans-serif",
//                       fontWeight: 'bold',
//                       fontSize: '0.75rem',
//                       borderRadius: '10px',
//                       px: 1,
//                       boxShadow: `0 2px 8px rgba(0, 0, 0, ${theme === 'dark' ? 0.3 : 0.1})`,
//                     }}
//                   />
//                   <motion.div
//                     sx={{
//                       position: 'absolute',
//                       inset: 0,
//                       background: 'rgba(0, 0, 0, 0.2)',
//                       opacity: 0,
//                       transition: 'opacity 0.3s ease',
//                       '&:hover': { opacity: 1 },
//                     }}
//                   />
//                 </Box>
//                 <CardContent sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 270, p: 4 }}>
//                   <Box>
//                     <Typography
//                       variant="h6"
//                       sx={{
//                         fontFamily: "'Poppins', sans-serif",
//                         fontWeight: 'bold',
//                         color: themeColors.heading,
//                         mb: 2,
//                         letterSpacing: '-0.015em',
//                       }}
//                     >
//                       {menu.name}
//                     </Typography>
//                     <Typography
//                       variant="body2"
//                       sx={{
//                         fontFamily: "'Inter', sans-serif",
//                         color: themeColors.body,
//                         lineHeight: 1.5,
//                         display: '-webkit-box',
//                         WebkitLineClamp: 3,
//                         WebkitBoxOrient: 'vertical',
//                         overflow: 'hidden',
//                       }}
//                     >
//                       {menu.description}
//                     </Typography>
//                   </Box>
//                   <Box sx={{ mt: 2 }}>
//                     <Typography
//                       variant="h6"
//                       sx={{
//                         fontFamily: "'Poppins', sans-serif",
//                         fontWeight: 'bold',
//                         color: themeColors.accent,
//                         mb: 2,
//                       }}
//                     >
//                       ₹{menu.price || '499'}
//                     </Typography>
//                     <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
//                       <Button
//                         component={Link}
//                         to={`/order/${menu.name.toLowerCase().replace(/\s/g, '-')}`}
//                         variant="contained"
//                         sx={{
//                           fontFamily: "'Poppins', sans-serif",
//                           fontWeight: 'bold',
//                           backgroundColor: themeColors.buttonBg,
//                           color: themeColors.heading,
//                           py: 1.5,
//                           borderRadius: '50px',
//                           width: '100%',
//                           boxShadow: `0 2px 8px rgba(0, 0, 0, ${theme === 'dark' ? 0.3 : 0.1})`,
//                           '&:hover': {
//                             backgroundColor: themeColors.buttonHover,
//                             boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
//                           },
//                         }}
//                       >
//                         Order Now
//                       </Button>
//                     </motion.div>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           ))
//         ) : (
//           <Typography
//             variant="h6"
//             sx={{
//               fontFamily: "'Poppins', sans-serif",
//               fontWeight: 'bold',
//               color: themeColors.body,
//               textAlign: 'center',
//               gridColumn: '1 / -1',
//               fontSize: { xs: '1rem', md: '1.25rem' },
//             }}
//           >
//             No items found in this category.
//           </Typography>
//         )}
//       </Box>
//     </Box>
//   );
// };

// export default Menu;













import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../components/context/ThemeContext';
import { Box, Card, CardContent, CardMedia, Typography, Button, Tabs, Tab, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { MenuList } from '../Data/data';

// Map categories to their regional script translations
const categoryTranslations = {
  'all': 'All',
  'South Indian': 'தென் இந்தியா', // Tamil
  'North Indian': 'उत्तर भारतीय', // Hindi
  'Gujarati': 'ગુજરાતી', // Gujarati
  'Maharashtrian': 'मराठी', // Marathi
  'Chaat': 'चाट', // Hindi
};

const Menu = () => {
  const { theme } = useContext(ThemeContext);
  const [category, setCategory] = useState('all');

  const categories = ['all', ...new Set(MenuList.map(item => item.category || 'Uncategorized'))];
  const filteredMenu = category === 'all' ? MenuList : MenuList.filter(item => item.category === category);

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
      tabsBg: '#ffffff',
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
      tabsBg: '#1f2937',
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
        fontFamily: "'Noto Sans', 'Poppins', sans-serif",
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 'bold',
          color: themeColors.heading,
          textAlign: 'center',
          mb: 8,
          letterSpacing: '-0.025em',
          fontSize: { xs: '2rem', md: '3rem' },
        }}
      >
        Our Exquisite Menu
      </Typography>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', mb: 8, px: { xs: 2, md: 0 }, display: 'flex', justifyContent: 'center' }}>
        <Tabs
          value={category}
          onChange={(e, newValue) => setCategory(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            background: themeColors.tabsBg,
            borderRadius: '50px',
            boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
            px: 2,
            py: 1,
            '& .MuiTabs-indicator': { backgroundColor: themeColors.accent, height: '3px' },
            '& .MuiTab-root': {
              textTransform: 'none',
              fontFamily: "'Noto Sans', 'Poppins', sans-serif",
              fontWeight: 'bold',
              color: themeColors.body,
              px: 3,
              py: 1.5,
              '&.Mui-selected': { color: themeColors.accent },
              '&:hover': {
                color: themeColors.accent,
                backgroundColor: theme === 'dark' ? 'rgba(250, 204, 21, 0.1)' : 'rgba(250, 204, 21, 0.05)',
              },
            },
          }}
        >
          {categories.map((cat, index) => (
            <Tab
              key={index}
              label={categoryTranslations[cat] || cat.charAt(0).toUpperCase() + cat.slice(1)}
              value={cat}
            />
          ))}
        </Tabs>
      </Box>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 2, md: 0 }, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr', lg: '1fr 1fr 1fr 1fr' }, gap: 3 }}>
        {filteredMenu.length > 0 ? (
          filteredMenu.map((menu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
              viewport={{ once: true }}
            >
              <Card
                sx={{
                  maxWidth: 320,
                  width: '100%',
                  height: 460,
                  borderRadius: '16px',
                  background: themeColors.cardBackground,
                  border: `1px solid ${themeColors.cardBorder}`,
                  boxShadow: `0 6px 24px rgba(0, 0, 0, ${theme === 'dark' ? 0.3 : 0.1})`,
                  transform: 'perspective(1000px) rotateX(2deg)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                  '&:hover': {
                    boxShadow: `0 10px 32px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.2})`,
                    transform: 'perspective(1000px) rotateX(0deg) translateY(-6px)',
                    borderColor: themeColors.accent,
                  },
                }}
              >
                <Box sx={{ position: 'relative', height: 190, overflow: 'hidden' }}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    <CardMedia
                      component="img"
                      sx={{ height: 190, objectFit: 'cover', borderRadius: '14px 14px 0 0' }}
                      image={menu.image || `https://picsum.photos/id/${100 + index}/320/190?food`}
                      alt={menu.name}
                      onError={(e) => (e.target.src = 'https://picsum.photos/320/190')}
                    />
                  </motion.div>
                  <Chip
                    label={categoryTranslations[menu.category] || menu.category?.charAt(0).toUpperCase() + menu.category?.slice(1) || 'Uncategorized'}
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      backgroundColor: themeColors.buttonBg,
                      color: themeColors.heading,
                      fontFamily: "'Noto Sans', 'Poppins', sans-serif",
                      fontWeight: 'bold',
                      fontSize: '0.75rem',
                      borderRadius: '10px',
                      px: 1,
                      boxShadow: `0 2px 8px rgba(0, 0, 0, ${theme === 'dark' ? 0.3 : 0.1})`,
                    }}
                  />
                  <motion.div
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(0, 0, 0, 0.2)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease',
                      '&:hover': { opacity: 1 },
                    }}
                  />
                </Box>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 270, p: 4 }}>
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 'bold',
                        color: themeColors.heading,
                        mb: 2,
                        letterSpacing: '-0.015em',
                      }}
                    >
                      {menu.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Inter', sans-serif",
                        color: themeColors.body,
                        lineHeight: 1.5,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {menu.description}
                    </Typography>
                  </Box>
                  <Box sx={{ mt: 2 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 'bold',
                        color: themeColors.accent,
                        mb: 2,
                      }}
                    >
                      ₹{menu.price || '499'}
                    </Typography>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Button
                        component={Link}
                        to={`/order/${menu.name.toLowerCase().replace(/\s/g, '-')}`}
                        variant="contained"
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 'bold',
                          backgroundColor: themeColors.buttonBg,
                          color: themeColors.heading,
                          py: 1.5,
                          borderRadius: '50px',
                          width: '100%',
                          boxShadow: `0 2px 8px rgba(0, 0, 0, ${theme === 'dark' ? 0.3 : 0.1})`,
                          '&:hover': {
                            backgroundColor: themeColors.buttonHover,
                            boxShadow: `0 4px 16px rgba(0, 0, 0, ${theme === 'dark' ? 0.4 : 0.15})`,
                          },
                        }}
                      >
                        Order Now
                      </Button>
                    </motion.div>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Noto Sans', 'Poppins', sans-serif",
              fontWeight: 'bold',
              color: themeColors.body,
              textAlign: 'center',
              gridColumn: '1 / -1',
              fontSize: { xs: '1rem', md: '1.25rem' },
            }}
          >
            No items found in this category.
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default Menu;