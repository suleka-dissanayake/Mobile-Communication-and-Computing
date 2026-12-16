export function filterCourses(courses, search, semester) {
  const query = search.trim().toLowerCase();
  return courses.filter((course) => {
    const matchesSearch = [course.code, course.name].some((field) =>
      String(field ?? "").toLowerCase().includes(query)
    );
    return matchesSearch && (semester === "All" || String(course.semester) === semester);
  });
}

export const totalCredits = (courses) =>
  courses.reduce((sum, course) => sum + Number(course.credits || 0), 0);
