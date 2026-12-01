import React, { useState, useEffect } from 'react';
import Card from '../CardMaker/Card';
import axios from 'axios';
import { sampleCourses } from '../../data/sampleCourses';
import './GetCourses.css';

function GetCourses() {
  const [courseData, setCourseData] = useState([]);
  const [purchasedIds, setPurchasedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function preview() {
      try {
        const userToken = localStorage.getItem('Usertoken');
        const requests = [
          axios.get('https://coursesellingapplication.onrender.com/courses/'),
        ];
        if (userToken) {
          requests.push(
            axios.get(
              'https://coursesellingapplication.onrender.com/user/purchases',
              { headers: { token: userToken } }
            )
          );
        }

        const [coursesRes, purchasesRes] = await Promise.all(requests);
        const dbCourses = coursesRes.data.courses || [];
        setCourseData(dbCourses.length > 0 ? dbCourses : sampleCourses);

        if (purchasesRes?.data?.allCourses) {
          setPurchasedIds(
            new Set(purchasesRes.data.allCourses.map((c) => c._id))
          );
        }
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
            <Card
              key={course._id}
              course={course}
              isPurchased={purchasedIds.has(course._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default GetCourses;
