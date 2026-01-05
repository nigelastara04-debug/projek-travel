import { useState } from "react";
import "./Booking.css";
import Navbar from "../components/Navbar";

/* Harga paket */
const PACKAGE_PRICE = {
  Bali: 8000000,
  Lombok: 6500000,
  "Raja Ampat": 12000000,
};

function Booking() {
  /* State */
  const [guest, setGuest] = useState(1);
  const [packageName, setPackageName] = useState("Bali");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  /* Hitung total harga otomatis */
  const totalPrice = PACKAGE_PRICE[packageName] * guest;

  /* Validasi & Simpan Booking */
  const handleBooking = async () => {
    if (!startDate || !endDate) {
      alert("Tanggal keberangkatan dan kepulangan wajib diisi");
      return;
    }

    if (new Date(endDate) <= new Date(startDate)) {
      alert("Tanggal kepulangan harus setelah tanggal keberangkatan");
      return;
    }

    if (guest < 1) {
      alert("Jumlah tamu minimal 1 orang");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          package: packageName,
          guest: guest,
          start_date: startDate,
          end_date: endDate,
          total_price: totalPrice,
        }),
      });

      const data = await response.json();
      alert(data.message || "Booking berhasil 🎉");
    } catch (error) {
      alert("Gagal melakukan booking");
    }
  };

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Booking Section */}
      <section className="booking-container">
        {/* Form Booking */}
        <div className="booking-form">
          <h2>🌍 Book Your Travel</h2>

          <label>📦 Choose Package</label>
          <select
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
          >
            <option value="Bali">Bali</option>
            <option value="Lombok">Lombok</option>
            <option value="Raja Ampat">Raja Ampat</option>
          </select>

          <label>📅 Tanggal Keberangkatan</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <label>📅 Tanggal Kepulangan</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />

          <label>👥 Jumlah Tamu</label>
          <div className="guest-control">
            <button onClick={() => guest > 1 && setGuest(guest - 1)}>
              -
            </button>
            <span>{guest}</span>
            <button onClick={() => setGuest(guest + 1)}>
              +
            </button>
          </div>

          <button className="btn-book" onClick={handleBooking}>
            Pesan
          </button>
        </div>

        {/* Summary */}
        <div className="booking-summary">
          <div className="image-placeholder" />

          <div className="total">
            <p>Total Harga</p>
            <h3>Rp {totalPrice.toLocaleString("id-ID")}</h3>
            <small>
              {guest} tamu × Rp{" "}
              {PACKAGE_PRICE[packageName].toLocaleString("id-ID")}
            </small>
          </div>
        </div>
      </section>
    </>
  );
}

export default Booking;
