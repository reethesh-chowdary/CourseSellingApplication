import React from 'react';
import './MainPage.css';
import { useNavigate } from 'react-router-dom';

const MainPage = () => {
  const navigate = useNavigate();
  const adminToken = localStorage.getItem('Admintoken');
  const userToken = localStorage.getItem('Usertoken');
  const isSignedIn = Boolean(adminToken || userToken);

  function goToDashboard() {
    if (adminToken) {
      navigate('/admin/dashboard');
    } else {
      navigate('/user/dashboard');
    }
  }

  return (
    <section className='main'>
      <div className='initial' id='mainInitial'>
        <span className='hero-badge'>Learn Without Limits</span>
        <h1>Master New Skills with CourseMaster</h1>
        <p>
          Explore curated, instructor-led courses designed to help you level up
          your career and build real-world projects.
        </p>
        <div className='hero-actions'>
          <button
            className='btn btn-primary'
            onClick={() => navigate('/courses/preview')}
          >
            Browse Courses
          </button>
          {isSignedIn ? (
            <button className='btn btn-secondary' onClick={goToDashboard}>
              Go to Dashboard
            </button>
          ) : (
            <button
              className='btn btn-secondary'
              onClick={() => navigate('/login')}
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default MainPage;
