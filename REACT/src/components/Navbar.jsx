import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Student Portal</h2>

      <NavLink to="/">Home</NavLink> |{" "}
      <NavLink to="/about">About</NavLink> |{" "}
      <NavLink to="/students">Students</NavLink>
    </nav>
  );
}

export default Navbar;