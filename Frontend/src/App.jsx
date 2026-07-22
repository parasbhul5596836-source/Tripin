import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { Routes, Route } from "react-router-dom";
import "./index.css";
import Destination from "./pages/Destination";
import Places from "./pages/Places";
import DestinationDetails from "./pages/DestinationDetails";




function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/places" element={<Places/>} />
      <Route path="/destinationDetails" element={<DestinationDetails />} />
    </Routes>
  );
}

export default App;