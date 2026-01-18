import { Routes, Route } from "react-router-dom";
import Booking from "./pages/Booking";
import BookingSuccess from "./pages/BookingSuccess";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Booking />} />
      <Route path="/booking-success" element={<BookingSuccess />} />
    </Routes>
  );
}

export default App;
