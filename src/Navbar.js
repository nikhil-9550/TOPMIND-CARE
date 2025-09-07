import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
import FreeTrialPopup from "./FreeTrialPopup";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__dot"></span>
        <Link to="/">Topmind Care</Link>
      </div>
      <ul className="navbar__links">
        <li>
          <NavLink to="/">Why</NavLink>
        </li>
        <li>
          <NavLink to="/">Programs</NavLink>
        </li>
        <li>
          <NavLink to="/">Features</NavLink>
        </li>
        <li>
          <NavLink to="/">For Parents</NavLink>
        </li>
        <li>
          <NavLink to="/">FAQ</NavLink>
        </li>
        <li>
          <NavLink className="navbar__start-btn">
            <FreeTrialPopup/>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;
