import React, { useState } from 'react';
import './Navbar.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();
  const isAdmin = !!localStorage.getItem('Admintoken');
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!(localStorage.getItem('Admintoken') || localStorage.getItem('Usertoken'))
  );

  function loggingOut() {
    localStorage.removeItem('Admintoken');
    localStorage.removeItem('Usertoken');
    setIsLoggedIn(false);
    navigate('/');
    window.location.reload();
  }

  function Verification() {
    if (localStorage.getItem('Admintoken')) {
      navigate('/admin/dashboard');
    } else if (localStorage.getItem('Usertoken')) {
      navigate('/user/dashboard');
    } else {
      navigate('/login');
    }
  }

  return (
    <nav className='navbar'>
      <div className='logo' onClick={() => navigate('/')}>
        CourseMaster
      </div>
      <div className='lists'>
        <button
          className={`nav-btn ${location.pathname === '/' ? 'active' : ''}`}
          onClick={() => navigate('/')}
        >
          Home
        </button>
        <button
          className={`nav-btn ${location.pathname === '/courses/preview' ? 'active' : ''}`}
          onClick={() => navigate('/courses/preview')}
        >
          Courses
        </button>
        {!isAdmin && (
          <button
            className={`nav-btn nav-cart-btn ${location.pathname === '/cart' ? 'active' : ''}`}
            onClick={() => navigate('/cart')}
          >
            Cart{cartCount > 0 ? ` (${cartCount})` : ''}
          </button>
        )}
        {isLoggedIn && (
          <button
            className={`nav-btn ${
              location.pathname.startsWith('/admin') ||
              location.pathname.startsWith('/user')
                ? 'active'
                : ''
            }`}
            onClick={Verification}
          >
            Dashboard
          </button>
        )}
        {isLoggedIn ? (
          <button className='nav-btn nav-btn-outline' onClick={loggingOut}>
            Log Out
          </button>
        ) : (
          <button
            className={`nav-btn nav-btn-primary ${location.pathname === '/login' ? 'active' : ''}`}
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
