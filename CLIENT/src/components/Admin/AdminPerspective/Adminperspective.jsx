import React, { useEffect, useState } from 'react';
import './Adminperspective.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminCard from './AdminCard/AdminCard';

function Adminperspective() {
  const [courseData, setCourseData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function preview() {
      try {
        const response = await axios.get(
          'https://coursesellingapplication.onrender.com/admin/course/bulk',
          {
            headers: {
              token: localStorage.getItem('Admintoken'),
            },
          }
        );
        setCourseData(response.data.courses || []);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    }
    preview();
  }, []);

  return (
    <div className='courses-page'>
      <div className='courses-header'>
        <h2>Your Courses</h2>
        <p>Edit or delete courses you have published</p>
      </div>
      {loading ? (
        <div className='total'>
          <div className='loader'></div>
        </div>
      ) : courseData.length > 0 ? (
        <div className='course-list'>
          {courseData.map((course) => (
            <AdminCard key={course._id} course={course} />
          ))}
        </div>
      ) : (
        <div className='status-message'>
          <p>You have not created any courses yet.</p>
          <button
            className='btn btn-primary'
            onClick={() => navigate('/admin/addcourse')}
          >
            Add Your First Course
          </button>
        </div>
      )}
    </div>
  );
}

export default Adminperspective;
