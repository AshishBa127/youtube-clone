import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Grid, Link as MuiLink } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginUser } from '../services/api';
import { setLogin } from '../redux/authSlice';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setShowPassword(true);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const credentials = { email, password };
      const userData = await loginUser(credentials);
      dispatch(setLogin({ user: userData }));
      navigate('/');
    } catch (error) {
      alert('Login failed. Please check your credentials.');
    }
  };

  return (
    <Paper elevation={3} sx={{ display: 'flex', width: '100%', maxWidth: '800px' }}>
      {/* Left Blue Panel */}
      <Grid item xs={12} sm={5} sx={{
        backgroundColor: '#2874f0',
        color: 'white',
        p: 4,
        display: { xs: 'none', sm: 'flex' },
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}>
        <Box>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Login
          </Typography>
          <Typography variant="h6" sx={{ mt: 2, fontWeight: 'normal' }}>
            Get access to your Orders, Wishlist and Recommendations
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png" alt="Login graphic" style={{ width: '100%', maxWidth: '200px' }} />
        </Box>
      </Grid>

      {/* Right White Panel */}
      <Grid item xs={12} sm={7} sx={{ p: 4, display: 'flex', flexDirection: 'column' }}>
        
        {!showPassword ? (
          <Box component="form" onSubmit={handleEmailSubmit} sx={{ mt: 4 }}>
            <TextField
              variant="standard"
              margin="normal"
              required
              fullWidth
              id="email"
              label="Enter Email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
            />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 4, display: 'block' }}>
              By continuing, you agree to Flipkart's Terms of Use and Privacy Policy.
            </Typography>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 2, backgroundColor: '#fb641b', '&:hover': { backgroundColor: '#e95e14' }, p: 1.2 }}
            >
              Request OTP
            </Button>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleLoginSubmit} sx={{ mt: 4 }}>
            <Typography>Logging in with {email}</Typography>
            <TextField
              variant="standard"
              margin="normal"
              required
              fullWidth
              name="password"
              label="Enter Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 4, mb: 2, backgroundColor: '#fb641b', '&:hover': { backgroundColor: '#e95e14' }, p: 1.2 }}
            >
              Login
            </Button>
          </Box>
        )}

        <MuiLink component={RouterLink} to="/register" variant="body2" sx={{ mt: 'auto', alignSelf: 'center' }}>
          New to Flipkart? Create an account
        </MuiLink>
      </Grid>
    </Paper>
  );
}

export default LoginPage;