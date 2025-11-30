import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography, List, ListItem, ListItemText, ListItemAvatar, Avatar, Divider, Button, Paper } from '@mui/material';
import { getCartByUserId, placeOrder, createRazorpayOrder } from '../services/api';

function CartPage() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);
  const keyId = "rzp_test_kB1EjAVjqIxHP4"; // Your Razorpay Key ID

  useEffect(() => {
    if (user) {
      const fetchCart = async () => {
        try {
          const cartData = await getCartByUserId(user.id);
          setCart(cartData);
        } catch (error) {
          console.error("Failed to fetch cart");
        } finally {
          setLoading(false);
        }
      };
      fetchCart();
    } else {
        setLoading(false);
    }
  }, [user]);

  const handleCheckout = async () => {
    try {
      // 1. Place the order in our database
      const orderDetails = { userId: user.id, shippingAddress: "Default Shipping Address" };
      const newOrder = await placeOrder(orderDetails);

      // 2. Create a payment order with Razorpay
      const paymentDetails = {
        orderId: newOrder.id,
        userId: user.id,
        amount: newOrder.totalAmount,
        currency: "INR",
        receipt: `order_receipt_${newOrder.id}`
      };
      const rzpOrder = await createRazorpayOrder(paymentDetails);

      // 3. Open the Razorpay payment modal
      const options = {
        key: keyId,
        amount: rzpOrder.amount,
        currency: rzpOrder.currency,
        name: "Flipkart Clone",
        description: `Payment for Order #${newOrder.id}`,
        order_id: rzpOrder.id,
        handler: function (response) {
          alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
          // Here you would typically redirect to an order confirmation page
        },
        prefill: {
          name: user.firstName,
          email: user.email,
        },
      };
      const rzp1 = new window.Razorpay(options);
      rzp1.open();

    } catch (error) {
      alert("Checkout failed. Please try again.");
    }
  };

  if (loading) return <Typography>Loading cart...</Typography>;
  if (!user) return <Typography>Please log in to view your cart.</Typography>;
  if (!cart || cart.cartItems.length === 0) return <Typography>Your cart is empty.</Typography>;

  return (
    <Paper sx={{ p: 3, mt: 4 }}>
      <Typography variant="h4" gutterBottom>Your Shopping Cart</Typography>
      <List>
        {cart.cartItems.map((item) => (
          <Box key={item.id}>
            <ListItem>
              <ListItemAvatar>
                <Avatar src={item.productImageUrl || 'https://via.placeholder.com/150'} />
              </ListItemAvatar>
              <ListItemText primary={item.productName} secondary={`Quantity: ${item.quantity}`} />
              <Typography variant="body1">₹{item.itemTotalPrice.toFixed(2)}</Typography>
            </ListItem>
            <Divider variant="inset" component="li" />
          </Box>
        ))}
      </List>
      <Box sx={{ mt: 3, textAlign: 'right' }}>
        <Typography variant="h5">Total: ₹{cart.totalCartPrice.toFixed(2)}</Typography>
        <Button variant="contained" color="primary" sx={{ mt: 2 }} onClick={handleCheckout}>
          Proceed to Checkout
        </Button>
      </Box>
    </Paper>
  );
}

export default CartPage;