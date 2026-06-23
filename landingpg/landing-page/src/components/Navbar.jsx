import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">MyLanding</h1>

      <div className="nav-links">
        <Link to="/welcome">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/pricing">Pricing</Link>
      </div>
    </nav>
  );
}