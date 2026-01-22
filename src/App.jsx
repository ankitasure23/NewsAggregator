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

      <div id="categoriesSection" className="categories-section mb-44">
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
          <span className="title-divider">
            <span className="diamond"></span>
          </span>
      </div>

      <div id="aboutSection" className="about-section">
        <div className="section-square mb-3">
          <h2 className="text-2xl">ABOUT US</h2>
        </div>
        <div className="about-subHeading">
          <h1>The Story behind <span>The Story</span></h1>
        </div>
        <div className="about-content">
          <div className="about-contentLeft">
            <div className="about-principleDiv">
              <p className="aboutPrinciple">"In an era of endless noise, we believe in the power of stories that matter. Stories that inform, inspire, and stay with you long after the scroll."</p>
              <p className="mt-4 text-xl text-amber-300 font-serif">- OUR FOUNDING PRINCIPLE</p>
            </div>
            <p className="about-mainPara">NewsNest was created to simplify how the world consumes news.In an age of endless headlines and fragmented information, we bring together the most important stories from trusted global sources — curated, condensed, and delivered with clarity.</p>
            <p className="about-SubPara">Our platform aggregates real-time news across technology, business, world affairs, sports, and health — transforming complex reporting into short, focused narratives that respect your time without compromising accuracy.</p>
            <p className="about-PhilPara">We believe news should inform, not overwhelm.
            Every story you see is selected to offer relevance, context, and balance — helping readers stay aware, not anxious.</p>
          </div>
          <div className="about-contentRight">
              <div className="features-card">

                <h3 className="features-title">What We Offer</h3>

                        <ul className="features-list">
                          <li>
                            <span className="feature-dot"></span>
                            Real-time news aggregation from trusted global sources
                          </li>

                          <li>
                            <span className="feature-dot"></span>
                            Short-form summaries designed for fast, focused reading
                          </li>

                          <li>
                            <span className="feature-dot"></span>
                            Coverage across technology, business, world, sports, and health
                          </li>

                          <li>
                            <span className="feature-dot"></span>
                            Editorial balance without noise or sensationalism
                          </li>

                          <li>
                            <span className="feature-dot"></span>
                            A clean, distraction-free reading experience
                          </li>
                        </ul>

                      </div>
          </div>
        </div>
      </div>
      <div id="contactUsSection" className="contactUs-section"></div>
    </>
  );
}

export default App;
