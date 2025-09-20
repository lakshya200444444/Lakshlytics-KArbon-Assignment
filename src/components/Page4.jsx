import React from "react";
import "../styles/page4.css";
import quote from "../assets/page4/quotes.png";
import stars from "../assets/page4/stars.png";
import profile from "../assets/page4/profile.png";

function Page4() {
  return (
    <div className="page4-container">
      <div className="page4-main-content">
        <div className="page4-left-content">
          <h1 className="page4-heading">
            Powering the growth of 100+ business & retailers in Indonesia.
          </h1>
          <p className="page4-subtitle">
            From single store, startups, to large multi-store brands.
          </p>
        </div>
        <div className="page4-right-content">
          <button className="carousel-nav carousel-nav-left">
            <span>&lt;</span>
          </button>

          <div className="testimonial-card">
            <img src={quote} alt="quote" className="page4-quote" />
            <img src={stars} alt="stars" className="page4-stars" />
            <p className="page4-testimonial">
              "With Lakshlytics, we're able to easily track our performance in full
              detail. It's become an essential tool for us to grow and engage
              with our audience."
            </p>
            <div className="profile-section">
              <img src={profile} alt="profile" className="page4-profile" />
              <div className="profile-info">
                <h3 className="page4-name">Jaquon Hart</h3>
                <p className="page4-title">
                  Digital Marketing Executive, Hypebeast
                </p>
              </div>
            </div>
            <div className="carousel-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>

          <button className="carousel-nav carousel-nav-right">
            <span>&gt;</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Page4;
