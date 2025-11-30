import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import HomePage from './pages/HomePage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import CartPage from './pages/CartPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import OrdersPage from './pages/OrdersPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { 
        index: true, 
        element: <HomePage /> 
      },
      { 
        path: "/product/:productId", 
        element: <ProductDetailPage /> 
      },
      { 
        path: "/login", 
        element: <LoginPage /> 
      },
      { 
        path: "/register", 
        element: <RegisterPage /> 
      },
      { 
        path: "/cart", 
        element: <CartPage /> 
      },
      { 
        path: "/profile", 
        element: <ProfilePage /> 
      },
      { 
        path: "/orders", 
        element: <OrdersPage /> 
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
);