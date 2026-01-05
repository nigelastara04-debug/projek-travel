import { useState } from "react";
import "./App.css";

function App() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    setShowLogoutModal(false);
    alert("Anda berhasil logout");
    window.location.href = "/login";
  };

  return (
    <main>
      <h1>Traveling Web</h1>
      <p>Selamat datang di website traveling 🌍✈️</p>

      <button onClick={() => setShowLogoutModal(true)}>
        Logout
      </button>

      {showLogoutModal && (
        <div className="overlay">
          <div className="modal">
            <h2>Konfirmasi Logout</h2>
            <p>Apakah Anda yakin ingin logout dari aplikasi?</p>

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
    </main>
  );
}

export default App;
