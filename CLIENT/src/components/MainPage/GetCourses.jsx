import React, { useState, useEffect } from 'react';
import Card from '../CardMaker/Card';
import axios from 'axios';
import { sampleCourses } from '../../data/sampleCourses';
import './GetCourses.css';

function GetCourses() {
  const [courseData, setCourseData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function preview() {
      try {
        const response = await axios.get('https://coursesellingapplication.onrender.com/courses/');
        const dbCourses = response.data.courses || [];
        setCourseData(dbCourses.length > 0 ? dbCourses : sampleCourses);
      } catch {
        setCourseData(sampleCourses);
      } finally {
        setLoading(false);
      }
    }
    preview();
  }, []);

  return (
    <div className='courses-page'>
      <div className='courses-header'>
        <h2>Course Catalog</h2>
        <p>Add courses to your cart and start learning today</p>
      </div>
      {loading ? (
        <div className='total'><div className='loader'></div></div>
      ) : (
        <div className='course-list'>
          {courseData.map((course) => (
            <Card key={course._id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}

export default GetCourses;
