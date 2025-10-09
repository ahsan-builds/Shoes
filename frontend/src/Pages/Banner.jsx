import React from "react";
import "./Banner.css";
import { SiNike } from "react-icons/si";

const Banner = () => {
  return (
    <div className="banner">
      <div className="banner-left-side">
        <div className="banner-left-content">
          <div className="banner-logo">
            <SiNike />
          </div>
          <div className="banner-heading">
            <h3>
              JUST<span className="dot1">.</span>
              <br />
              DO<span className="dot2">.</span> <br />
              IT<span className="dot3">.</span>
            </h3>
          </div>
        </div>
      </div>
      <div className="banner-right-side">
        <div className="banner-right-content">
          <div className="banner-image-player">
            <img src="Player3.png" alt="" className="img" />
          </div>
          <div className="banner-image-6">
            <img src="6.png" alt="" className="img-6" />
          </div>
          <div className="banner-image-0">
            <img src="0.png" alt="" className="img-0" />
          </div>
          <div className="banner-discount-text">
            <div className="banner-discount-percent">%</div>
            <div className="banner-discount-off">
              <h1>OFF</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
