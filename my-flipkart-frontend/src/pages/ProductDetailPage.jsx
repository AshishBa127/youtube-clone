import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography, Grid, Button, CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import { fetchProductById, addToCart } from '../services/api';

function ProductDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get user state from Redux to check if they are logged in
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    const getProduct = async () => {
      const productData = await fetchProductById(productId);
      setProduct(productData);
      setLoading(false);
    };
    getProduct();
  }, [productId]);
  
  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please log in to add items to your cart.');
      return;
    }
    try {
      const cartItem = { productId: product.id, quantity: 1 };
      await addToCart(user.id, cartItem);
      alert(`${product.name} has been added to your cart!`);
    } catch (error) {
      alert('Failed to add item to cart.');
    }
  };

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  }

  if (!product) {
    return <Typography>Product not found.</Typography>;
  }

  return (
    <Grid container spacing={4}>
      <Grid item xs={12} md={6}>
        <img src={product.imageUrl || 'https://via.placeholder.com/400'} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
      </Grid>
      <Grid item xs={12} md={6}>
        <Typography variant="h4" gutterBottom>{product.name}</Typography>
        <Typography variant="h5" color="text.secondary" gutterBottom>₹{product.price}</Typography>
        <Typography variant="body1" paragraph>{product.description}</Typography>
        <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleAddToCart}>
          Add to Cart
        </Button>
      </Grid>
    </Grid>
  );
}

export default ProductDetailPage;