import React from "react";
import "./Hero.css";
import { BsArrowRight } from "react-icons/bs";

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="left-content">
        <img src="NewShoe.png" alt="Shoe" className="shoe-image" />
      </div>
      <div className="right-content">
        <h1 className="hero-title">
          styles for
          <br />
          self love
        </h1>
        <div className="button">
          SHOP NOW
          <span className="arrow">
            <BsArrowRight />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
