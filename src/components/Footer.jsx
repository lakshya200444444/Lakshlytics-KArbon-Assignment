import React from "react";
import google from "../assets/footer/google-foot.png";
import twitter from "../assets/footer/twitter-foot.png";
import insta from "../assets/footer/insta-foot.png";
import linkedin from "../assets/footer/linkedin-foot.png";
import heart from "../assets/footer/heart-foot.png";
import "../styles/footer.css";

function Footer() {
  return (
    <div className="footer-container">
      <div className="footer-main-content">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>
              Lakshlytics
              <span className="oval">•</span>
            </h3>
            <p>
              Build a modern and creative
              <br />
              website with crealand
            </p>
            <ul className="footer-social-links">
              <li>
                <a href="https://google.com" aria-label="Google">
                  <img src={google} alt="Google" />
                </a>
              </li>
              <li>
                <a href="https://twitter.com" aria-label="Twitter">
                  <img src={twitter} alt="Twitter" />
                </a>
              </li>
              <li>
                <a href="https://instagram.com" aria-label="Instagram">
                  <img src={insta} alt="Instagram" />
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" aria-label="LinkedIn">
                  <img src={linkedin} alt="LinkedIn" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Product</h4>
            <ul>
              <li>
                <a href="/landingpage">Landingpage</a>
              </li>
              <li>
                <a href="/features">Features</a>
              </li>
              <li>
                <a href="/documentation">Documentation</a>
              </li>
              <li>
                <a href="/referral">Referral Program</a>
              </li>
              <li>
                <a href="/pricing">Pricing</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="/documentation">Documentation</a>
              </li>
              <li>
                <a href="/design">Design</a>
              </li>
              <li>
                <a href="/themes">Themes</a>
              </li>
              <li>
                <a href="/illustrations">Illustrations</a>
              </li>
              <li>
                <a href="/ui-kit">UI Kit</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li>
                <a href="/about">About</a>
              </li>
              <li>
                <a href="/terms">Terms</a>
              </li>
              <li>
                <a href="/privacy">Privacy Policy</a>
              </li>
              <li>
                <a href="/careers">Careers</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>More</h4>
            <ul>
              <li>
                <a href="/documentation">Documentation</a>
              </li>
              <li>
                <a href="/license">License</a>
              </li>
              <li>
                <a href="/changelog">Changelog</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <img src={heart} alt="Heart" />
          <br />
          <p>Copyright © 2021. Crafted with love.</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
