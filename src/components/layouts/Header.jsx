import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { AppBar, Box, Drawer, IconButton, Toolbar, Typography, Tooltip } from '@mui/material';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import PersonIcon from '@mui/icons-material/Person';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      className={`text-center p-4 h-full ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}
    >
      <Typography
        variant="h6"
        className={`flex items-center justify-center mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
      >
        <RestaurantMenuIcon className="mr-2" />
        Masala Maniac
      </Typography>
      <hr className={`mb-4 ${theme === 'dark' ? 'border-gray-700' : 'border-gray-300'}`} />
      <ul className="space-y-2">
        {['Home', 'Menu', 'About', 'Contact'].map((item) => (
          <li key={item}>
            <NavLink
              to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
              className={({ isActive }) =>
                `block ${theme === 'dark' ? 'text-white' : 'text-gray-900'} hover:text-yellow-400 transition-colors duration-300 ${
                  isActive ? 'text-yellow-400 font-semibold' : ''
                }`
              }
            >
              {item}
            </NavLink>
          </li>
        ))}
      </ul>
      <Box className="mt-4">
        <NavLink
          to="/profile"
          className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'} hover:text-yellow-400 transition-colors duration-300 flex items-center justify-center`}
        >
          <PersonIcon className="mr-2" />
          Profile
        </NavLink>
      </Box>
    </Box>
  );

  return (
    <Box className="shadow-xl">
      <AppBar
        position="sticky"
        className={`transition-all duration-300 ${theme === 'dark' ? 'bg-gradient-to-r from-gray-900 to-gray-800' : 'bg-gradient-to-r from-gray-100 to-gray-200'}`}
        elevation={4}
      >
        <Toolbar className="container mx-auto px-4">
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            className={`mr-2 sm:hidden ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
          >
            <MenuOpenIcon />
          </IconButton>
          <Typography
            variant="h6"
            className={`flex items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'} flex-grow font-bold tracking-tight`}
          >
            <RestaurantMenuIcon className="mr-2" />
            Masala Maniac
          </Typography>
          <Box className="hidden sm:flex items-center space-x-6">
            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
              <NavLink
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className={({ isActive }) =>
                  `${theme === 'dark' ? 'text-white' : 'text-gray-900'} hover:text-yellow-400 transition-colors duration-300 font-medium ${
                    isActive ? 'text-yellow-400 border-b-2 border-yellow-400' : ''
                  }`
                }
              >
                <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  {item}
                </motion.span>
              </NavLink>
            ))}
            <Tooltip title="Profile">
              <NavLink to="/profile">
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                  <IconButton className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    <PersonIcon />
                  </IconButton>
                </motion.div>
              </NavLink>
            </Tooltip>
            <Tooltip title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
              <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <IconButton onClick={toggleTheme} className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {theme === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
              </motion.div>
            </Tooltip>
          </Box>
          <Box className="sm:hidden flex items-center space-x-2">
            <Tooltip title="Profile">
              <NavLink to="/profile">
                <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                  <IconButton className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    <PersonIcon />
                  </IconButton>
                </motion.div>
              </NavLink>
            </Tooltip>
            <Tooltip title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
              <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                <IconButton onClick={toggleTheme} className={`${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {theme === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
              </motion.div>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="nav">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: '240px' },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
    </Box>
  );
};

export default Header;