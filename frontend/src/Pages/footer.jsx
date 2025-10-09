import React from "react";
import "./Footer.css";
const Footer = () => {
  return (
    <footer className="footer-container">
      {/* Left Footer */}
      <div>
        <div>
          {/*Upper-Div*/}
          <div className="footer-top">
            <div className="footer-column-left">
              <div>
                <h1 className="footer-heading">TRENDING</h1>
              </div>

              <div>
                <ul className="footer-links">
                  <li>Cross Training Shoes</li>
                  <li>White Shoes</li>
                  <li>High Tops</li>
                  <li>Hiking</li>
                  <li>Black Shoes</li>
                  <li>Nursing Shoes</li>
                  <li>Men's Track Pants</li>
                  <li>Women's Athletic Leggings</li>
                  <li>90s Windbreakers</li>
                </ul>
              </div>
            </div>

            <div className="footer-column-right">
              <div>
                <h1 className="footer-heading">FRANCHISE</h1>
              </div>

              <div>
                <ul className="footer-links">
                  <li>Zig</li>
                  <li>Nano</li>
                  <li>Floatride</li>
                  <li>Club C</li>
                  <li>Classic Leather</li>
                  <li>Pump</li>
                  <li>Workout</li>
                  <li>Freestyle Hi</li>
                  <li>Classic Nylon</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/*Lower Div*/}
        <div className="footer-bottom">
          {/* logo */}
          <div className="footer-logo">
            <h3>
              green <br /> leg
            </h3>
          </div>

          <div className="footer-meta">
            <div>COPYRIGHT BY GREENLEG</div>
            <div>US fLAGUSA</div>
          </div>
        </div>
      </div>

      {/* Right Footer */}
      <div>
        <div className="">
          {/*Upper-Div*/}
          <div className="footer-top">
            <div className="footer-column-left">
              <div>
                <div>
                  <div>
                    <h1 className="footer-heading">EXPLORE</h1>
                  </div>
                  <ul className="footer-links">
                    <li>Blog</li>
                    <li>Home Workouts</li>
                    <li>Human Rights Award</li>
                    <li>Reebok Love</li>
                    <li>Build Our Kids' Success</li>
                  </ul>
                </div>

                <div>
                  <h1 className="footer-heading">COMPANY INFO</h1>
                </div>

                <ul className="footer-links">
                  <li>Blog</li>
                  <li>Home Workouts</li>
                  <li>Human Rights Award</li>
                  <li>Reebok Love</li>
                  <li>Build Our Kids' Success</li>
                </ul>
              </div>
            </div>

            <div className="footer-column-right">
              <div>
                <h1 className="footer-heading">SUPPORT</h1>
              </div>

              <div>
                <ul className="footer-links">
                  <li>Return & Exchange Policy</li>
                  <li>Self-Service Returns</li>
                  <li>Store Locator</li>
                  <li>FAQs</li>
                  <li>Shipping & Delivery</li>
                  <li>Track Your Order</li>
                  <li>My Account</li>
                  <li>Contact Us</li>
                </ul>
              </div>
            </div>

            <div className="footer-column-extra">
              <div>
                <div>
                  <div>
                    <h1 className="footer-heading">GIFT CARDS</h1>
                  </div>
                  <ul className="footer-links">
                    <li>E-GIFT CARDS</li>
                    <li>PHYSICAL GIFT CARDS</li>
                    <li>CHECK YOUR BALANCE</li>
                  </ul>
                </div>

                <div>
                  <h1 className="footer-heading">Programs</h1>
                </div>

                <ul className="footer-links">
                  <li>Greenleg PROMOTIONS</li>
                  <li>Hero Discount Program</li>
                  <li>Student Discount Program</li>
                  <li>Affilate Programs</li>
                  <li>Greenleg Trainer Network</li>
                  <li>Greenleg loyalty program</li>
                  <li>Greenleg boston track club</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="right-lower-section">
            {/* Lower div */}
            <div>
              <hr className="underline" />
            </div>

            <div>
              <ul className="bottom-bar">
                <li>Data settings</li>
                <li>Do not sell my personal information</li>
                <li>Cookies</li>
                <li>Sitemap</li>
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
