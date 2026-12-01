function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  const totalCredits = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0,
  );

  return (
    <section>
      <h2>My Schedule</h2>

      {selectedCourses.length === 0 ? (
        <p>No Course Selected</p>
      ) : (
        <>
          <ul>
            {selectedCourses.map((course) => (
              <li key={course.id}>
                <span>
                  <strong>{course.code}</strong> - {course.title} (
                  {course.credits} cr)
                </span>

                <button onClick={() => onRemoveCourse(course.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <p>Total Credits: {totalCredits}</p>

          {totalCredits > 16 && (
            <p>Warning: Credit Overload (Exceeds 16 credits)</p>
          )}
        </>
      )}
    </section>
  );
}

export default ScheduleSummary;
