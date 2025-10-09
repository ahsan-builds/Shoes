import React from "react";
import "./Shoe.css";
import { BsSuitHeart } from "react-icons/bs";
import { FaPlus } from "react-icons/fa";

const Shoes = () => {
  return (
    <div className="shoe-container">
      <div className="shoe-inside-container"></div>
      <div className="shoe-headings">
        <div className="shoe-heading-primary">
          <h1>Popular</h1>
        </div>

        <div className="shoe-heading-secondary">
          <h2>Right Now</h2>
        </div>
      </div>

      <div className="shoe-cards-container">

        {/* Card 1 */}
        <div className="shoe-card-1">
          <div>
            <img src="Heart.png" alt="" className="wishlist-icon-1" />
          </div>

          <div>
            <h1 className="shoe-card-title-1">Cardi</h1>
          </div>

          <div>
            <img src="Cardi.png" alt="" className="shoe-card-image-1" />
          </div>

          <div className="shoe-card-details-1">
            <div className="shoe-card-name-1">
              <h1 className="shoe-title-1">Nike Air VaporMax 2022 FK</h1>
            </div>

            <div className="shoe-card-right-1">
              <div>
                <h1 className="shoe-price-1">$130</h1>
              </div>

              <div className="shoe-add-1">
                <FaPlus className="add-icon-1" />
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="shoe-card-2">
          <div>
            <img src="Heart.png" alt="" className="wishlist-icon-2" />
          </div>

          <div>
            <h1 className="shoe-card-title-2">Leather</h1>
          </div>

          <div>
            <img src="Leather.png" alt="" className="shoe-card-image-2" />
          </div>

          <div className="shoe-card-details-2">
            <div className="shoe-card-name-2">
              <h1 className="shoe-title-2">Nike Air VaporMax 2022 FK</h1>
            </div>

            <div className="shoe-card-right-2">
              <div>
                <h1 className="shoe-price-2">$130</h1>
              </div>

              <div className="shoe-add-2">
                <FaPlus className="add-icon-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="shoe-card-3">
          <div>
            <img src="Heart.png" alt="" className="wishlist-icon-3" />
          </div>

          <div>
            <h1 className="shoe-card-title-3">Legacy</h1>
          </div>

          <div>
            <img src="Legacy.png" alt="" className="shoe-card-image-3" />
          </div>

          <div className="shoe-card-details-3">
            <div className="shoe-card-name-3">
              <h1 className="shoe-title-3">Nike Air VaporMax 2022 FK</h1>
            </div>

            <div className="shoe-card-right-3">
              <div>
                <h1 className="shoe-price-3">$130</h1>
              </div>

              <div className="shoe-add-3">
                <FaPlus className="add-icon-3" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Shoes;
