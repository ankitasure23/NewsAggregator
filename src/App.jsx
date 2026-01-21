import { useState } from "react";
import "./App.css";
import newsnestImage from "./assets/newsnest.jpg";
import Play from "./assets/play.svg";
import Arrow from "./assets/side-arrow.svg";
import Browse from "./assets/browse.svg";
import CategoryCard from "./Components/CategoryCard.jsx";
import { categories } from "./assets/categories.js";


function App() {
  return (
    <>
      <div className="header-div pt-7 pb-7">
        <h1 className="text-white font-serif font-bold text-2xl">
          The Daily Reels
        </h1>
        <div className="move-to-parts">
          <button className="about" href="#aboutSection">
            About
          </button>
          <button className="categories" href="#categoriesSection">
            Categories
          </button>
          <button className="contactUs" href="#contactUsSection">
            Contact Us
          </button>
        </div>
        <div className="header-right-button">
          <button className="signUp">Sign Up</button>
          <button className="signIn">Sign In</button>
        </div>
      </div>

      <div className="established">
        <h2>EST. 2026 — DIGITAL EDITION</h2>
      </div>

      <div className="hero-section">
        <div className="title pt-7">
          <h1 className="font-bold text-7xl font-serif text-white">
            News Reimagined
          </h1>
          <h1 className="forANewEra font-semi-bold text-7xl font-serif italic">
            For A New Era
          </h1>
          <span className="title-divider">
            <span className="diamond"></span>
          </span>
          <h2 className="sub-title font-">
            "Where timeless journalism meets the art of the scrolling. Curated
            stories, beautifully presented, infinitely engaging."
          </h2>

          <div className="buttons-div">
            <button className="beginScroll">
              <img src={Play} alt="Play" className="w-5 h-6" /> BEGIN SCROLLING{" "}
              <img src={Arrow} alt="" className="w-5 h-6" />
            </button>
            <button className="browseSections text-amber-100">
              <img src={Browse} alt="" className="w-5 h-6" />
              BROWSE SECTIONS{" "}
            </button>
          </div>
        </div>
        <div className="frame">
          <img
            id="newsnestImage"
            className="newsnest-Image"
            src={newsnestImage}
            alt="Image"
          />
        </div>
      </div>

      <div id="categoriesSection" className="categories-section">
        <div className="section-diamond">
          <h2>THE SECTIONS</h2>
        </div>
        <h1>Areas Of <span className="truth">Insight</span></h1>
        <div className="category-tagline"><p>Expertly curated coverage across the topics that matter most. Each section, a window into what shapes our world.</p></div>
        <div className="card-container">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              description={category.description}
              icon={category.icon}
            />
          ))}
        </div>
      </div>

      <div id="aboutSection" className="about-section"></div>
      <div id="contactUsSection" className="contactUs-section"></div>
    </>
  );
}

export default App;
