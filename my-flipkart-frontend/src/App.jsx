import { useEffect } from 'react';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from './redux/cartSlice';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCart(user.id));
    }
  }, [isAuthenticated, dispatch, user]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Box component="main" sx={{ flex: '1 0 auto', display: 'flex', justifyContent: 'center', alignItems: 'center', p: 3 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}

export default App;