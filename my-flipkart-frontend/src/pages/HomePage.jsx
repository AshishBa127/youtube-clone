import { useState, useEffect } from 'react';
import { Grid, Card, CardMedia, CardContent, Typography, Button, Box, IconButton } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addItemToCart, updateItemQuantity, removeItem } from '../redux/cartSlice';
import { fetchProducts } from '../services/api';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

function HomePage() {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    const getProducts = async () => {
      const productsData = await fetchProducts();
      setProducts(productsData);
      setLoading(false);
    };
    getProducts();
  }, []);

  const handleAddItem = (productId) => {
    if (!isAuthenticated) {
      alert('Please log in to add items to your cart.');
      return;
    }
    dispatch(addItemToCart({ userId: user.id, cartItem: { productId, quantity: 1 } }));
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateItemQuantity({ userId: user.id, productId, newQuantity }));
    } else {
      dispatch(removeItem({ userId: user.id, productId }));
    }
  };

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>
      <Grid container spacing={4}>
        {products.map((product) => {
          const cartItem = cartItems.find(item => item.productId === product.id);
          return (
            <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
              <Card>
                <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <CardMedia
                    component="img"
                    height="140"
                    image={product.imageUrl || 'https://via.placeholder.com/150'}
                    alt={product.name}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h6" component="div">{product.name}</Typography>
                    <Typography variant="body2" color="text.secondary">₹{product.price}</Typography>
                  </CardContent>
                </Link>
                <Box sx={{ p: 1, display: 'flex', justifyContent: 'center' }}>
                  {cartItem ? (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <IconButton onClick={() => handleUpdateQuantity(product.id, cartItem.quantity - 1)} color="primary">
                        <RemoveIcon />
                      </IconButton>
                      <Typography sx={{ mx: 2 }}>{cartItem.quantity}</Typography>
                      <IconButton onClick={() => handleUpdateQuantity(product.id, cartItem.quantity + 1)} color="primary">
                        <AddIcon />
                      </IconButton>
                    </Box>
                  ) : (
                    <Button size="small" variant="outlined" onClick={() => handleAddItem(product.id)}>
                      Add
                    </Button>
                  )}
                </Box>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </div>
  );
}

export default HomePage;