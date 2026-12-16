import { useState } from "react";
import { fetchCourses } from "../services/courseApi";

export default function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  const loadCourses = async () => {
    setLoading(true);
    setError("");
    setLoaded(false);
    setCourses([]);
    try {
      setCourses(await fetchCourses());
      setLoaded(true);
    } catch (err) {
      setError(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  return { courses, loading, loaded, error, loadCourses };
}
