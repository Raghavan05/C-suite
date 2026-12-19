import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import axios from "axios";
import TopBar from "../TopBar/TopBar";
import Header from "../Header/Header";
import CustomCalendar from "../Calendar/Calendar";
import Statistics from "../Statistics/Statistics";
import LoadingPage from "../LoadingPage/LoadingPage";
import CourseRecommendation from "../CourseRecomend/CourseRecommendation";
import ErrorDataFetchOverlay from "../Error/ErrorDataFetchOverlay";
import { API_ORIGIN } from "../../../api/baseapi";

const getPurchasedIds = (userInfo) =>
  Array.isArray(userInfo?.coursePurchased)
    ? userInfo.coursePurchased
        .map((item) => (typeof item === "string" ? item : item?.courseId))
        .filter(Boolean)
    : [];

function Home() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [recommendedCourses, setRecommendedCourses] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_ORIGIN}/api/courseDetail`);
        const courses = Array.isArray(response.data) ? response.data : [];

        const userInfo = JSON.parse(localStorage.getItem("userDataUpdated"));
        if (userInfo) {
          const purchasedIds = getPurchasedIds(userInfo);
          const filteredCourses = courses.filter(
            (course) => !purchasedIds.includes(course._id)
          );
          setRecommendedCourses(filteredCourses);
        } else {
          setRecommendedCourses(courses);
        }
        setIsLoading(false);
      } catch (err) {
        console.error("Error fetching course details:", err);
        setFetchError(true);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return <LoadingPage />;
  }

  if (fetchError) {
    return <ErrorDataFetchOverlay />;
  }

  return (
    <div className="mainContent">
      <TopBar />
      <div className="headerPart">
        <Header />
        <CustomCalendar />
      </div>
      <Statistics />
      <div className="home-courseBox">
        <div className="home-courseHeader">
          <div>
            <h3>Recommended Courses</h3>
            <p className="home-courseSubtitle">
              Curated executive programs to accelerate your leadership journey
            </p>
          </div>
          <button
            type="button"
            className="home-viewAllBtn"
            onClick={() => navigate("/home/courses")}
          >
            Browse All Courses
          </button>
        </div>
        {recommendedCourses.length === 0 ? (
          <div className="home-emptyCourses">
            <p>You have already enrolled in every available course.</p>
            <button
              type="button"
              className="home-viewAllBtn"
              onClick={() => navigate("/home/enrolled")}
            >
              Go to My Courses
            </button>
          </div>
        ) : (
          <div className="home-course">
            {recommendedCourses.slice(0, 7).map((course) => (
              <CourseRecommendation
                key={course._id}
                title={course.title}
                courseId={course._id}
                imgName={course.image}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
