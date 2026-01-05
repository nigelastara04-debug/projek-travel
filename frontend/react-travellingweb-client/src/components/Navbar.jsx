import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">TravelGo</div>

      <ul className="nav-menu">
        <li>Home</li>
        <li>Destination</li>
        <li>Packages</li>
        <li className="logout">Logout</li>
      </ul>
    </nav>
  );
}

export default Navbar;
