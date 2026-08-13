const Workout = require("../models/Workout");

// Base exercise library, grouped by workout type + goal.
// Each entry is scaled by fitness level below.
const EXERCISE_LIBRARY = {
  Cardio: [
    { name: "Jumping Jacks", sets: 3, reps: "20" },
    { name: "High Knees", sets: 3, reps: "30 sec" },
    { name: "Mountain Climbers", sets: 3, reps: "15" },
    { name: "Jump Rope", sets: 3, reps: "60 sec" },
  ],
  Strength: [
    { name: "Push-ups", sets: 4, reps: "12" },
    { name: "Squats", sets: 4, reps: "15" },
    { name: "Lunges", sets: 3, reps: "12 (each leg)" },
    { name: "Plank", sets: 3, reps: "45 sec" },
  ],
  HIIT: [
    { name: "Burpees", sets: 4, reps: "10" },
    { name: "Jump Squats", sets: 4, reps: "15" },
    { name: "Mountain Climbers", sets: 3, reps: "20" },
    { name: "Skater Jumps", sets: 3, reps: "12 (each side)" },
  ],
  Yoga: [
    { name: "Sun Salutation", sets: 1, reps: "5 rounds" },
    { name: "Warrior Pose", sets: 1, reps: "30 sec (each side)" },
    { name: "Downward Dog", sets: 1, reps: "45 sec" },
    { name: "Child's Pose", sets: 1, reps: "60 sec" },
  ],
  "Full Body": [
    { name: "Burpees", sets: 3, reps: "10" },
    { name: "Squats", sets: 3, reps: "15" },
    { name: "Push-ups", sets: 3, reps: "12" },
    { name: "Plank", sets: 3, reps: "45 sec" },
  ],
};

const EQUIPMENT_BONUS = {
  Dumbbells: { name: "Dumbbell Press", sets: 3, reps: "12" },
  "Resistance Bands": { name: "Band Rows", sets: 3, reps: "15" },
  Kettlebell: { name: "Kettlebell Swings", sets: 3, reps: "15" },
  "Gym Equipment": { name: "Leg Press Machine", sets: 3, reps: "12" },
};

const GOAL_FOCUS = {
  "Weight Loss": "High-rep, high-intensity work to maximize calorie burn.",
  "Muscle Gain": "Controlled reps with a focus on time-under-tension.",
  Strength: "Lower reps, heavier effective load, longer rest between sets.",
  Endurance: "Moderate load, higher volume, minimal rest.",
  Flexibility: "Slow, controlled movement with a focus on range of motion.",
};

const LEVEL_MULTIPLIER = {
  Beginner: 0.75,
  Intermediate: 1,
  Advanced: 1.3,
};

function scaleReps(reps, multiplier) {
  const match = reps.match(/^(\d+)(.*)$/);
  if (!match) return reps;
  const base = parseInt(match[1], 10);
  const scaled = Math.max(1, Math.round(base * multiplier));
  return `${scaled}${match[2]}`;
}

function generatePlan({ goal, level, equipment, workoutType, duration }) {
  const base = EXERCISE_LIBRARY[workoutType] || EXERCISE_LIBRARY["Full Body"];
  const multiplier = LEVEL_MULTIPLIER[level] || 1;
  const durationMinutes = parseInt(duration, 10) || 30;

  // More time available -> include the equipment bonus exercise and add a set.
  const exercises = base.map((ex) => ({
    name: ex.name,
    detail: `${ex.sets} x ${scaleReps(ex.reps, multiplier)}`,
  }));

  if (equipment !== "None" && EQUIPMENT_BONUS[equipment]) {
    const bonus = EQUIPMENT_BONUS[equipment];
    exercises.push({
      name: bonus.name,
      detail: `${bonus.sets} x ${scaleReps(bonus.reps, multiplier)}`,
    });
  }

  if (durationMinutes >= 45) {
    exercises.push({
      name: "Extra Conditioning Round",
      detail: "Repeat the circuit once more",
    });
  }

  const plan = [
    { name: "Warm-up", detail: "5 min light cardio + dynamic stretching" },
    ...exercises,
    { name: "Cool Down", detail: "5 min static stretching" },
  ];

  return { plan, focus: GOAL_FOCUS[goal] || "" };
}

function calcBmi(heightCm, weightKg) {
  if (!heightCm || !weightKg) return undefined;
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

// POST /api/workouts — generate a plan and save it
exports.createWorkout = async (req, res) => {
  try {
    const {
      name,
      age,
      gender,
      height,
      weight,
      level,
      goal,
      equipment,
      workoutType,
      duration,
    } = req.body;

    if (!name || !level || !goal || !workoutType || !duration) {
      return res.status(400).json({
        error: "name, level, goal, workoutType, and duration are required",
      });
    }

    const { plan } = generatePlan({ goal, level, equipment, workoutType, duration });
    const bmi = calcBmi(Number(height), Number(weight));

    const workout = await Workout.create({
      name,
      age,
      gender,
      height,
      weight,
      level,
      goal,
      equipment,
      workoutType,
      duration,
      bmi,
      plan,
    });

    res.status(201).json(workout);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/workouts?name=Optional — list history, newest first
exports.getWorkouts = async (req, res) => {
  try {
    const filter = {};
    if (req.query.name) {
      filter.name = new RegExp(`^${req.query.name}$`, "i");
    }
    const workouts = await Workout.find(filter).sort({ createdAt: -1 }).limit(50);
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/workouts/:id
exports.getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout) return res.status(404).json({ error: "Workout not found" });
    res.json(workout);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/workouts/:id
exports.deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findByIdAndDelete(req.params.id);
    if (!workout) return res.status(404).json({ error: "Workout not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
