import { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Badge, IconButton, Popover, List, ListItemButton, ListItemText, Divider, ListItemIcon, InputBase, Paper } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setLogout } from '../redux/authSlice';

// Import all necessary Icons
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

function Header() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const cartItemCount = useSelector((state) => state.cart.items.length);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [userMenuAnchorEl, setUserMenuAnchorEl] = useState(null);
  const [moreMenuAnchorEl, setMoreMenuAnchorEl] = useState(null);

  const handleUserMenuClick = (event) => setUserMenuAnchorEl(event.currentTarget);
  const handleUserMenuClose = () => setUserMenuAnchorEl(null);
  const handleMoreMenuClick = (event) => setMoreMenuAnchorEl(event.currentTarget);
  const handleMoreMenuClose = () => setMoreMenuAnchorEl(null);
  const handleLogout = () => {
    handleUserMenuClose();
    dispatch(setLogout());
    navigate('/');
  };

  const openUserMenu = Boolean(userMenuAnchorEl);
  const openMoreMenu = Boolean(moreMenuAnchorEl);
  
  // Define the lighter text color for the buttons
  const buttonTextColor = '#212121'; // A standard dark gray

  return (
    <AppBar position="sticky" sx={{ bgcolor: 'white', color: buttonTextColor, boxShadow: '0 2px 4px 0 rgba(0,0,0,.08)' }}>
      <Toolbar sx={{ justifyContent: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', maxWidth: '1200px' }}>
          
          {/* Logo */}
          <Box sx={{ minWidth: '140px', mr: 2 }}>
            <Link to="/">
              <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png" alt="Flipkart" style={{ width: '75px' }} />
            </Link>
          </Box>

          {/* Search Bar */}
          <Paper
            component="form"
            sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', flexGrow: 1, boxShadow: 'none', backgroundColor: '#f0f5ff' }}
          >
            <IconButton sx={{ p: '10px' }} aria-label="search">
              <SearchIcon />
            </IconButton>
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              placeholder="Search for Products, Brands and More"
            />
          </Paper>

          {/* Buttons Section */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', ml: 2 }}>
            {/* Login/User Menu Button */}
            <Button
              onClick={handleUserMenuClick}
              startIcon={isAuthenticated ? null : <AccountCircleIcon />}
              endIcon={<KeyboardArrowDownIcon />}
              sx={{ color: buttonTextColor, textTransform: 'none', fontSize: '1rem', fontWeight: 'bold' }}
            >
              {isAuthenticated ? user.firstName : 'Login'}
            </Button>
            {/* Login Popover */}
            <Popover
              open={openUserMenu}
              anchorEl={userMenuAnchorEl}
              onClose={handleUserMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
              {isAuthenticated ? (
                <List>
                  <ListItemButton component={Link} to="/profile" onClick={handleUserMenuClose}><ListItemText primary="My Profile" /></ListItemButton>
                  <ListItemButton component={Link} to="/orders" onClick={handleUserMenuClose}><ListItemText primary="Orders" /></ListItemButton>
                  <Divider />
                  <ListItemButton onClick={handleLogout}><ListItemText primary="Logout" /></ListItemButton>
                </List>
              ) : (
                <List>
                  <ListItemButton component={Link} to="/login" onClick={handleUserMenuClose}><ListItemText primary="Login" /></ListItemButton>
                  <ListItemButton component={Link} to="/register" onClick={handleUserMenuClose}><ListItemText primary="Sign Up" /></ListItemButton>
                </List>
              )}
            </Popover>

            {/* Other Header Buttons */}
            <Button color="inherit" component={Link} to="/cart" startIcon={<ShoppingCartIcon />} sx={{ textTransform: 'none', fontSize: '1rem', fontWeight: 'bold', color: buttonTextColor }}>
              <Badge badgeContent={cartItemCount} color="error" sx={{ mr: 1 }}>
                Cart
              </Badge>
            </Button>
            <Button color="inherit" startIcon={<BusinessCenterIcon />} sx={{ textTransform: 'none', fontSize: '1rem', fontWeight: 'bold', color: buttonTextColor }}>
              Become a Seller
            </Button>
            <IconButton color="inherit" onClick={handleMoreMenuClick} sx={{ color: buttonTextColor }}>
              <MoreVertIcon />
            </IconButton>
            {/* "More" Popover */}
            <Popover
              open={openMoreMenu}
              anchorEl={moreMenuAnchorEl}
              onClose={handleMoreMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
              <List>
                <ListItemButton><ListItemText primary="Notification Preferences" /></ListItemButton>
                <ListItemButton><ListItemText primary="24x7 Customer Care" /></ListItemButton>
              </List>
            </Popover>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;