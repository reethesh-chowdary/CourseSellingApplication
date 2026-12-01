import React, { useEffect } from 'react';
import './AdminCard.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80';

function AdminCard({ course }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('Admintoken')) {
      alert('Please Login As Admin First');
      navigate('/');
      window.location.reload();
    }
  }, [navigate]);

  async function onDelete() {
    try {
      const response = await axios.delete(
        `https://coursesellingapplication.onrender.com/admin/deletecourse?courseId=${course._id}`,
        {
          headers: {
            token: localStorage.getItem('Admintoken'),
          },
        }
      );
      if (response.status === 200) {
        alert('Course deleted successfully');
        window.location.reload();
      }
    } catch (error) {
      console.error('Error deleting course:', error);
      alert('Failed to delete course. Please try again.');
    }
  }

  async function onEdit() {
    try {
      const response = await axios.get(
        `https://coursesellingapplication.onrender.com/admin/editcourse?courseId=${course._id}`,
        {
          headers: {
            token: localStorage.getItem('Admintoken'),
          },
        }
      );
      if (response.status === 200 && response.data.course) {
        navigate('/admin/editcourse', {
          state: { course: response.data.course },
        });
      } else {
        alert('Course not found');
      }
    } catch (error) {
      console.error('Error fetching course for edit:', error);
      alert('Failed to fetch course details for editing. Please try again.');
    }
  }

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
        <p className='course-price'>₹{Number(course.price || 0).toLocaleString()}</p>
        <div className='course-actions'>
          <button className='edit-btn' onClick={onEdit}>
            Edit
          </button>
          <button className='delete-btn' onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminCard;
