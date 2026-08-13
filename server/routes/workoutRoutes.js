const express = require("express");
const router = express.Router();
const {
  createWorkout,
  getWorkouts,
  getWorkoutById,
  deleteWorkout,
} = require("../controllers/workoutController");

router.post("/", createWorkout);
router.get("/", getWorkouts);
router.get("/:id", getWorkoutById);
router.delete("/:id", deleteWorkout);

module.exports = router;
