import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import "./Navbar.css";
import "./Home.css";
import "./FreeTrialPopup.css";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* All links render the full single page for this demo */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}
export default App;
