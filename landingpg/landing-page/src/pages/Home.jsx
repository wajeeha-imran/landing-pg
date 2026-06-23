import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Build Your Dream Website</h1>
        <p>Modern, responsive and optimized for every device.</p>

        <button onClick={() => navigate("/welcome")}>
          Get Started
        </button>
      </div>
    </section>
  );
}