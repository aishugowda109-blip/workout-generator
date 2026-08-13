export default function WorkoutResult({ workout, error }) {
  return (
    <div className="card">
      <h2>
        <i className="fa-solid fa-heart-pulse"></i>
        Your Personalized Workout
      </h2>
      <div id="result">
        {error && <p className="error-text">{error}</p>}
        {!error && !workout && (
          <p>
            Fill the details above and click <b>Generate Workout</b>
          </p>
        )}
        {!error && workout && (
          <>
            {workout.bmi && (
              <p>
                <b>BMI:</b> {workout.bmi}
              </p>
            )}
            <ul>
              {workout.plan.map((ex, i) => (
                <li key={i}>
                  <b>{ex.name}</b>
                  {ex.detail ? ` — ${ex.detail}` : ""}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
