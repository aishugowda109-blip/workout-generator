import { useState } from "react";

const initialState = {
  name: "",
  age: "",
  gender: "Male",
  height: "",
  weight: "",
  level: "Beginner",
  goal: "Weight Loss",
  equipment: "None",
  workoutType: "Cardio",
  duration: "30 Minutes",
};

export default function WorkoutForm({ onGenerate, loading }) {
  const [form, setForm] = useState(initialState);

  function handleChange(e) {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  }

  function handleReset() {
    setForm(initialState);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      alert("Please enter your name.");
      return;
    }
    onGenerate(form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="card">
        <h2>
          <i className="fa-solid fa-user"></i>
          Personal Information
        </h2>
        <div className="form-grid">
          <div className="input-box">
            <label>Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div className="input-box">
            <label>Age</label>
            <input
              type="number"
              id="age"
              placeholder="Enter age"
              value={form.age}
              onChange={handleChange}
            />
          </div>
          <div className="input-box">
            <label>Gender</label>
            <select id="gender" value={form.gender} onChange={handleChange}>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div className="input-box">
            <label>Height (cm)</label>
            <input
              type="number"
              id="height"
              placeholder="Height"
              value={form.height}
              onChange={handleChange}
            />
          </div>
          <div className="input-box">
            <label>Weight (kg)</label>
            <input
              type="number"
              id="weight"
              placeholder="Weight"
              value={form.weight}
              onChange={handleChange}
            />
          </div>
          <div className="input-box">
            <label>Fitness Level</label>
            <select id="level" value={form.level} onChange={handleChange}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>
          <i className="fa-solid fa-fire"></i>
          Workout Preferences
        </h2>
        <div className="form-grid">
          <div className="input-box">
            <label>Fitness Goal</label>
            <select id="goal" value={form.goal} onChange={handleChange}>
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Strength</option>
              <option>Endurance</option>
              <option>Flexibility</option>
            </select>
          </div>
          <div className="input-box">
            <label>Available Equipment</label>
            <select id="equipment" value={form.equipment} onChange={handleChange}>
              <option>None</option>
              <option>Dumbbells</option>
              <option>Resistance Bands</option>
              <option>Kettlebell</option>
              <option>Gym Equipment</option>
            </select>
          </div>
          <div className="input-box">
            <label>Workout Type</label>
            <select id="workoutType" value={form.workoutType} onChange={handleChange}>
              <option>Cardio</option>
              <option>Strength</option>
              <option>HIIT</option>
              <option>Yoga</option>
              <option>Full Body</option>
            </select>
          </div>
          <div className="input-box">
            <label>Workout Duration</label>
            <select id="duration" value={form.duration} onChange={handleChange}>
              <option>15 Minutes</option>
              <option>30 Minutes</option>
              <option>45 Minutes</option>
              <option>60 Minutes</option>
            </select>
          </div>
        </div>
      </div>

      <div className="button-area">
        <button type="submit" disabled={loading}>
          <i className="fa-solid fa-bolt"></i>
          {loading ? "Generating..." : "Generate Workout"}
        </button>
        <button type="button" className="reset" onClick={handleReset}>
          <i className="fa-solid fa-rotate-right"></i>
          Reset
        </button>
      </div>
    </form>
  );
}
