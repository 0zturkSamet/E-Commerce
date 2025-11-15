import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Button,
  Box,
  Container,
} from '@mui/material';
import {
  ShoppingCart,
  Home,
  Store,
} from '@mui/icons-material';

const Navbar = () => {
  const navigate = useNavigate();
  const { totalQuantity } = useSelector((state) => state.cart);

  return (
    <AppBar position="sticky" elevation={2}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Store sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontWeight: 700,
              color: 'inherit',
              textDecoration: 'none',
              letterSpacing: '.1rem',
            }}
          >
            ModernShop
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            <Button
              component={Link}
              to="/"
              sx={{ my: 2, color: 'white', display: 'block' }}
              startIcon={<Home />}
            >
              Home
            </Button>
            <Button
              component={Link}
              to="/products"
              sx={{ my: 2, color: 'white', display: 'block' }}
              startIcon={<Store />}
            >
              Products
            </Button>
          </Box>

          <Typography
            variant="h5"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontWeight: 700,
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            ModernShop
          </Typography>

          <Box sx={{ flexGrow: 0 }}>
            <IconButton
              size="large"
              aria-label="shopping cart"
              color="inherit"
              onClick={() => navigate('/cart')}
            >
              <Badge badgeContent={totalQuantity} color="secondary">
                <ShoppingCart />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
