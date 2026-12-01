import React from 'react';
import './UserCard.css';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80';

function Purchasecard({ course }) {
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
          <span className='course-price'>
            ₹{Number(course.price || 0).toLocaleString()}
          </span>
          <span className='purchased-badge'>Purchased</span>
        </div>
      </div>
    </div>
  );
}

export default Purchasecard;
