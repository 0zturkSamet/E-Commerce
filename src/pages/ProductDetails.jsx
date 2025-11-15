import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Paper,
  Chip,
  Rating,
  Divider,
} from '@mui/material';
import {
  AddShoppingCart,
  ArrowBack,
  LocalShipping,
  Security,
} from '@mui/icons-material';
import { addToCart } from '../store/cartSlice';
import { products } from '../utils/products';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          Product not found
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/products')}
          sx={{ mt: 2 }}
        >
          Back to Products
        </Button>
      </Container>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/products')}
          sx={{ mb: 3 }}
        >
          Back to Products
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Paper
                elevation={3}
                sx={{
                  overflow: 'hidden',
                  borderRadius: 4,
                }}
              >
                <Box
                  component="img"
                  src={product.image}
                  alt={product.name}
                  sx={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                  }}
                />
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box>
                <Chip
                  label={product.category}
                  color="primary"
                  sx={{ mb: 2, fontWeight: 600 }}
                />
                <Typography variant="h3" component="h1" gutterBottom fontWeight={700}>
                  {product.name}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Rating value={product.rating} precision={0.5} readOnly />
                  <Typography variant="body1" color="text.secondary" sx={{ ml: 1 }}>
                    {product.rating} / 5.0
                  </Typography>
                </Box>

                <Typography variant="h4" color="primary" fontWeight={700} sx={{ mb: 3 }}>
                  ${product.price.toFixed(2)}
                </Typography>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" gutterBottom fontWeight={600}>
                  Description
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  {product.description}
                </Typography>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="body1" fontWeight={600} sx={{ mb: 1 }}>
                    Availability:{' '}
                    {product.stock > 0 ? (
                      <span style={{ color: 'green' }}>
                        In Stock ({product.stock} available)
                      </span>
                    ) : (
                      <span style={{ color: 'red' }}>Out of Stock</span>
                    )}
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={<AddShoppingCart />}
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  sx={{ mb: 2, py: 1.5, fontSize: '1.1rem' }}
                >
                  Add to Cart
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  onClick={() => navigate('/cart')}
                  sx={{ mb: 3, py: 1.5 }}
                >
                  Go to Cart
                </Button>

                <Divider sx={{ my: 3 }} />

                <Paper elevation={0} sx={{ bgcolor: 'grey.50', p: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LocalShipping sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2">
                      <strong>Free shipping</strong> on orders over $100
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Security sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2">
                      <strong>Secure checkout</strong> with encryption
                    </Typography>
                  </Box>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ProductDetails;
