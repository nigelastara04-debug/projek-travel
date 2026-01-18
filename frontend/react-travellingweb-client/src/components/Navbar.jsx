import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    setShowLogoutModal(false);
    alert("Anda berhasil logout");
    window.location.href = "/login"; // nanti bisa diganti router
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">Traveling Web</div>

        <ul className="nav-menu">
          <li>Home</li>
          <li>Booking</li>
          <li onClick={() => setShowLogoutModal(true)} className="logout">
            Logout
          </li>
        </ul>
      </nav>

      {showLogoutModal && (
        <div className="overlay">
          <div className="modal">
            <h2>Konfirmasi Logout</h2>
            <p>Apakah Anda yakin ingin logout?</p>

            <div className="modal-actions">
              <button onClick={() => setShowLogoutModal(false)}>
                Batal
              </button>
              <button className="danger" onClick={handleLogout}>
                Ya, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
