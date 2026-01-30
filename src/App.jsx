import { useState } from "react";
import "./App.css";
import newsnestImage from "./assets/newsnest.jpg";
import Play from "./assets/play.svg";
import Arrow from "./assets/side-arrow.svg";
import Browse from "./assets/browse.svg";
import CategoryCard from "./Components/CategoryCard.jsx";
import { categories } from "./assets/categories.js";
import BackToTop from "./Components/BackToTop.jsx";
import {Routes, Route } from "react-router-dom";
import Reels from "./pages/Reels";
import LandingPage from "./pages/LandingPage.jsx";


function App() {
  return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/reels/:category" element={<Reels />} />
      </Routes>
  );
}

export default App;
