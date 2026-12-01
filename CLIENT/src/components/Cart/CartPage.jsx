import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../../context/CartContext';
import './CartPage.css';

function CartPage() {
  const { cartItems, removeFromCart, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [error, setError] = useState('');

  async function handleCheckout() {
    const userToken = localStorage.getItem('Usertoken');
    if (!userToken) {
      navigate('/user/signin');
      return;
    }

    setCheckingOut(true);
    setError('');

    try {
      const purchasable = cartItems.filter(
        (item) => !String(item._id).startsWith('sample-')
      );

      for (const item of purchasable) {
        await axios.post(
          `https://coursesellingapplication.onrender.com/courses/purchase?courseId=${item._id}`,
          {},
          { headers: { token: userToken } }
        );
      }

      clearCart();
      setOrderComplete(true);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        'Checkout failed. Please make sure the backend server is running.';
      setError(msg);
    } finally {
      setCheckingOut(false);
    }
  }

  if (orderComplete) {
    return (
      <div className='cart-page'>
        <div className='cart-empty-card'>
          <span className='cart-success-badge'>Order Confirmed</span>
          <h2>Thank you for your purchase!</h2>
          <p>Your courses have been added to your account.</p>
          <div className='cart-empty-actions'>
            <button
              className='btn btn-primary'
              onClick={() => navigate('/user/purchases')}
            >
              View My Purchases
            </button>
            <button
              className='btn btn-secondary'
              onClick={() => navigate('/courses/preview')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='cart-page'>
      <div className='cart-header'>
        <h2>Shopping Cart</h2>
        <p>
          {cartItems.length === 0
            ? 'Your cart is currently empty'
            : `${cartItems.length} course${cartItems.length > 1 ? 's' : ''} in your cart`}
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className='cart-empty-card'>
          <h3>No courses in your cart yet</h3>
          <p>Explore our catalog and add courses you would like to learn.</p>
          <button
            className='btn btn-primary'
            onClick={() => navigate('/courses/preview')}
          >
            Browse Courses
          </button>
        </div>
      ) : (
        <div className='cart-layout'>
          <div className='cart-items-list'>
            {cartItems.map((item) => (
              <div key={item._id} className='cart-item-card'>
                <img
                  src={item.imageURL}
                  alt={item.title}
                  className='cart-item-image'
                />
                <div className='cart-item-info'>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className='cart-item-actions'>
                  <span className='cart-item-price'>${item.price}</span>
                  <button
                    className='cart-remove-btn'
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className='cart-summary-card'>
            <h3>Order Summary</h3>
            <div className='summary-row'>
              <span>Subtotal ({cartItems.length} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className='summary-row'>
              <span>Platform Fee</span>
              <span>$0.00</span>
            </div>
            <div className='summary-divider' />
            <div className='summary-row summary-total'>
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            {error && <div className='cart-error'>{error}</div>}

            <button
              className='btn btn-primary cart-checkout-btn'
              onClick={handleCheckout}
              disabled={checkingOut}
            >
              {checkingOut ? 'Processing...' : 'Proceed to Checkout'}
            </button>
            <button
              className='btn btn-secondary cart-clear-btn'
              onClick={clearCart}
              disabled={checkingOut}
            >
              Clear Cart
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default CartPage;

