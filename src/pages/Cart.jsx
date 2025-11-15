import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Button,
  Divider,
  Paper,
} from '@mui/material';
import {
  Add,
  Remove,
  Delete,
  ShoppingCart,
  ArrowBack,
} from '@mui/icons-material';
import { addToCart, removeFromCart, deleteItem } from '../store/cartSlice';
import { motion } from 'framer-motion';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart);

  if (items.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <ShoppingCart sx={{ fontSize: 100, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h4" gutterBottom>
          Your cart is empty
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Add some products to get started!
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/products')}
          sx={{ mt: 2 }}
        >
          Continue Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/products')}
            sx={{ mb: 2 }}
          >
            Continue Shopping
          </Button>
          <Typography variant="h3" component="h1" gutterBottom fontWeight={700}>
            Shopping Cart
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {totalQuantity} item{totalQuantity !== 1 ? 's' : ''} in your cart
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Card sx={{ mb: 2, display: 'flex', p: 2 }}>
                  <CardMedia
                    component="img"
                    sx={{ width: 150, borderRadius: 2 }}
                    image={item.image}
                    alt={item.name}
                  />
                  <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, ml: 2 }}>
                    <CardContent sx={{ flex: '1 0 auto', p: 0 }}>
                      <Typography variant="h6" component="h3" fontWeight={600}>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {item.description}
                      </Typography>
                      <Typography variant="h6" color="primary" sx={{ mt: 2 }} fontWeight={700}>
                        ${item.price.toFixed(2)}
                      </Typography>
                    </CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => dispatch(removeFromCart(item.id))}
                          sx={{ bgcolor: 'action.hover' }}
                        >
                          <Remove />
                        </IconButton>
                        <Typography variant="h6" sx={{ minWidth: 40, textAlign: 'center' }}>
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => dispatch(addToCart(item))}
                          sx={{ bgcolor: 'action.hover' }}
                        >
                          <Add />
                        </IconButton>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography variant="h6" fontWeight={600}>
                          ${item.totalPrice.toFixed(2)}
                        </Typography>
                        <IconButton
                          color="error"
                          onClick={() => dispatch(deleteItem(item.id))}
                        >
                          <Delete />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                </Card>
              </motion.div>
            ))}
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, position: 'sticky', top: 80 }}>
              <Typography variant="h5" gutterBottom fontWeight={600}>
                Order Summary
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body1">Subtotal:</Typography>
                  <Typography variant="body1" fontWeight={600}>
                    ${totalAmount.toFixed(2)}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body1">Shipping:</Typography>
                  <Typography variant="body1" fontWeight={600}>
                    ${totalAmount > 100 ? '0.00' : '9.99'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body1">Tax (10%):</Typography>
                  <Typography variant="body1" fontWeight={600}>
                    ${(totalAmount * 0.1).toFixed(2)}
                  </Typography>
                </Box>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>
                  Total:
                </Typography>
                <Typography variant="h6" fontWeight={700} color="primary">
                  ${(totalAmount + (totalAmount > 100 ? 0 : 9.99) + totalAmount * 0.1).toFixed(2)}
                </Typography>
              </Box>
              {totalAmount > 100 && (
                <Typography variant="body2" color="success.main" sx={{ mb: 2, textAlign: 'center' }}>
                  You get FREE shipping! 🎉
                </Typography>
              )}
              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={() => navigate('/checkout')}
                sx={{ mb: 2 }}
              >
                Proceed to Checkout
              </Button>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate('/products')}
              >
                Continue Shopping
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Cart;
