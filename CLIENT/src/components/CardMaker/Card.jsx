import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './card.css';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80';

function Card({ course, isPurchased = false }) {
  const { addToCart, isInCart } = useCart();
  const navigate = useNavigate();
  const isUser = !!localStorage.getItem('Usertoken');
  const inCart = isInCart(course._id);

  return (
    <div className='course-card'>
      <img
        src={course.imageURL || FALLBACK_IMAGE}
        alt={course.title}
        className='course-image'
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <div className='course-content'>
        <h3 className='course-title'>{course.title}</h3>
        <p className='course-description'>{course.description}</p>
        <div className='course-footer'>
          <span className='course-price'>${course.price}</span>
          {isUser && (isPurchased ? (
            <button
              className='card-btn card-btn-added'
              onClick={() => navigate('/user/purchases')}
            >
              Purchased
            </button>
          ) : inCart ? (
            <button
              className='card-btn card-btn-added'
              onClick={() => navigate('/cart')}
            >
              In Cart · View
            </button>
          ) : (
            <button
              className='card-btn'
              onClick={() => addToCart(course)}
            >
              Add to Cart
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Card;
