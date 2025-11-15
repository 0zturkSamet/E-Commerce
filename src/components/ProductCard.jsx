import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Rating,
} from '@mui/material';
import { AddShoppingCart, Visibility } from '@mui/icons-material';
import { addToCart } from '../store/cartSlice';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`, {
      position: 'top-right',
      autoClose: 2000,
    });
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          position: 'relative',
        }}
        onClick={handleViewDetails}
      >
        <Box sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1 }}>
          <Chip
            label={product.category}
            color="primary"
            size="small"
            sx={{ fontWeight: 600 }}
          />
        </Box>
        <CardMedia
          component="img"
          height="240"
          image={product.image}
          alt={product.name}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h6" component="h2" fontWeight={600}>
            {product.name}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Rating value={product.rating} precision={0.5} size="small" readOnly />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              ({product.rating})
            </Typography>
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              mb: 2,
            }}
          >
            {product.description}
          </Typography>
          <Typography variant="h5" color="primary" fontWeight={700}>
            ${product.price.toFixed(2)}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {product.stock > 0 ? (
              <span style={{ color: 'green' }}>In Stock ({product.stock})</span>
            ) : (
              <span style={{ color: 'red' }}>Out of Stock</span>
            )}
          </Typography>
        </CardContent>
        <CardActions sx={{ p: 2, pt: 0 }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<AddShoppingCart />}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            sx={{ mr: 1 }}
          >
            Add to Cart
          </Button>
          <Button
            variant="outlined"
            startIcon={<Visibility />}
            onClick={handleViewDetails}
          >
            View
          </Button>
        </CardActions>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
