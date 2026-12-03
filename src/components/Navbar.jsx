
import { NavLink, Link } from "react-router-dom";
import { Camera } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">

        <Link to="/" className="logo">
          <Camera size={27} />
          <span>عدسة<span className="orange">.</span></span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>الرئيسية</NavLink>
          <NavLink to="/blog">المدونة</NavLink>
          <a href="/#about">من نحن</a>
        </div>

        <Link to="/blog" className="nav-button">
          استكشف المقالات ←
        </Link>

      </div>
    </nav>
  );
}
