import heroImg from "../assets/hero.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Build Your Perfect Workout Plan</h1>
        <p>
          Enter your details and receive a workout routine based on your
          fitness level, goal, available equipment, and preferred workout
          style.
        </p>
      </div>
      <div className="hero-image">
        <img src={heroImg} alt="Workout" />
      </div>
    </section>
  );
}
