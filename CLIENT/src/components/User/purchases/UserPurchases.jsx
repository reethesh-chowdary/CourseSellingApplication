import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Purchasecard from '../usercard/Purchasecard.jsx';
import '../../MainPage/GetCourses.css';

function UserPurchases() {
  const [courseData, setCourseData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function preview() {
      try {
        const response = await axios.get(
          'https://coursesellingapplication.onrender.com/user/purchases',
          {
            headers: {
              token: localStorage.getItem('Usertoken'),
            },
          }
        );
        setCourseData(response.data.allCourses || []);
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
        <h2>My Purchased Courses</h2>
        <p>Access all the courses you have enrolled in</p>
      </div>
      {loading ? (
        <div className='total'>
          <div className='loader'></div>
        </div>
      ) : courseData.length > 0 ? (
        <div className='course-list'>
          {courseData.map((course) => (
            <Purchasecard key={course._id} course={course} />
          ))}
        </div>
      ) : (
        <div className='status-message'>
          <p>You have not purchased any courses yet.</p>
          <button
            className='btn btn-primary'
            onClick={() => navigate('/courses/preview')}
          >
            Browse Courses
          </button>
        </div>
      )}
    </div>
  );
}

export default UserPurchases;
