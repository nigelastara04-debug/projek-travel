import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Booking.css";
import Navbar from "../components/Navbar";

const PACKAGE_PRICE = {
  Bali: 8000000,
  Lombok: 6500000,
  "Raja Ampat": 12000000,
};

function Booking() {
  const navigate = useNavigate();

  const [guest, setGuest] = useState(1);
  const [packageName, setPackageName] = useState("Bali");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const totalPrice = PACKAGE_PRICE[packageName] * guest;

  const handleBooking = async () => {
    if (!startDate || !endDate) {
      alert("Tanggal wajib diisi");
      return;
    }

    if (new Date(endDate) <= new Date(startDate)) {
      alert("Tanggal kepulangan harus setelah keberangkatan");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          package: packageName,
          guest,
          start_date: startDate,
          end_date: endDate,
          total_price: totalPrice,
        }),
      });

      if (response.ok) {
        navigate("/booking-success"); // 🎉 PINDAH HALAMAN
      } else {
        alert("Booking gagal");
      }
    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <>
      <Navbar />

      <section className="booking-container">
        <div className="booking-form">
          <h2>🌍 Book Your Travel</h2>

          <select value={packageName} onChange={(e) => setPackageName(e.target.value)}>
            <option>Bali</option>
            <option>Lombok</option>
            <option>Raja Ampat</option>
          </select>

          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />

          <button onClick={handleBooking}>Pesan</button>
        </div>
      </section>
    </>
  );
}

export default Booking;
