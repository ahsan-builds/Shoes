import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="midNav">
      {/* logo */}
      <div className="logo">
        <h3>
          green <br /> leg
        </h3>
      </div>

      {/* Mid Content */}
      <ul>
        <li>
          <a href="#"> new-arrivals</a>
        </li>
        <li>
          <a href="#"> womens</a>{" "}
        </li>
        <li>
          <a href="#"> mens</a>
        </li>
        <li>
          <a href="#"> KIDS</a>
        </li>
      </ul>
      {/* right icons */}
      <div className="icons">
        <img src="searchIcon.svg" alt="search" className="img1" />
        <img src="Cart.svg" alt="cart" className="img2" />
        <img src="wishlist.svg" alt="wishlist" className="img3" />
        <img src="man.svg" alt="account" className="img4" />
      </div>
    </nav>
  );
};

export default Navbar;
