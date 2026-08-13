import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import WorkoutForm from "./components/WorkoutForm.jsx";
import WorkoutResult from "./components/WorkoutResult.jsx";
import HistoryList from "./components/HistoryList.jsx";
import { generateWorkout, fetchHistory, deleteWorkout } from "./api.js";

export default function App() {
  const [workout, setWorkout] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastName, setLastName] = useState("");

  useEffect(() => {
    loadHistory(lastName);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadHistory(name) {
    try {
      const data = await fetchHistory(name);
      setHistory(data);
    } catch (err) {
      // History is a nice-to-have; don't block the page on failure.
      console.error(err);
    }
  }

  async function handleGenerate(formData) {
    setLoading(true);
    setError("");
    try {
      const data = await generateWorkout(formData);
      setWorkout(data);
      setLastName(formData.name);
      loadHistory(formData.name);
    } catch (err) {
      setError(err.message || "Something went wrong generating your workout.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteWorkout(id);
      setHistory((prev) => prev.filter((h) => h._id !== id));
      if (workout && workout._id === id) setWorkout(null);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <>
      <Navbar />
      <Hero />
      <div className="container">
        <WorkoutForm onGenerate={handleGenerate} loading={loading} />
        <WorkoutResult workout={workout} error={error} />
        <HistoryList
          history={history}
          onSelect={(item) => setWorkout(item)}
          onDelete={handleDelete}
        />
      </div>
      <footer>Developed by Srusti & Rakshitha ❤️</footer>
    </>
  );
}
