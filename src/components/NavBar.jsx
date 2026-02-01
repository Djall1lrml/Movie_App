import { Link } from "react-router-dom";
import "../Styles/NavBar.css";
function NavBar() {
  return (
    <div>
      <nav className="navbar">
        <div className="navbar_brand">
          <Link to="/"> Movie App</Link>
        </div>
        <div className="nav_links">
          <Link to="/" className="nav_link">
            Home
          </Link>

          <Link to="/Favorite" className="nav_link">
            Favorite
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
