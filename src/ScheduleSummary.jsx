function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  return (
    <section>
      <h2>My Schedule</h2>

      {selectedCourses.length === 0 ? (
        <p>No Course Selected</p>
      ) : (
        <ul>
          {selectedCourses.map((course) => (
            <li key={course.id}>
              <span>
                <strong>{course.code}</strong> - {course.title} (
                {course.credits} cr)
              </span>

              <button onClick={() => onRemoveCourse(course.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ScheduleSummary;
