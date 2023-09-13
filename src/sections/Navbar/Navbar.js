import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <>
      {/* #NAVBAR */}
      <nav className="navbar">
        <ul className="navbar-list">
          <li className="navbar-item">
            <Link to={'/'}>
              <button className="navbar-link  active" data-nav-link>
                About
              </button>
            </Link>
          </li>
          <li className="navbar-item">
            <Link to={'/resume'}>
              <button className="navbar-link" data-nav-link>
                Resume
              </button>
            </Link>
          </li>
          <li className="navbar-item">
            <Link to={'/portfolio'}>
              <button className="navbar-link" data-nav-link>
                Portfolio
              </button>
            </Link>
          </li>
          <li className="navbar-item">
            <Link to={'/blog'}>
              <button className="navbar-link" data-nav-link>
                Blog
              </button>
            </Link>
          </li>
          <li className="navbar-item">
            <Link to={'/contact'}>
              <button className="navbar-link" data-nav-link>
                Contact
              </button>
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
