import React from "react";
import macbookImage from "../assets/macBook.png";
import uberImage from "../assets/uber.png";
import netflixImage from "../assets/netflix.png";
import googleImage from "../assets/google.png";
import slackImage from "../assets/slack.png";
import airbnbImage from "../assets/airbnb.png";

function Page2() {
  return (
    <div className="page2-container">
      <div className="brand-logos">
        <div className="logo slack">
          <img src={slackImage} />
        </div>
        <div className="logo netflix">
          <img src={netflixImage} />
        </div>
        <div className="logo google">
          <img src={googleImage} />
        </div>
        <div className="logo airbnb">
          <img src={airbnbImage} />
        </div>
        <div className="logo uber">
          <img src={uberImage} />
        </div>
      </div>

      <div className="main-content">
        <div className="content-left">
          <h1 className="main-heading">
            Schedule Your Post
            <br />
            Whenever You Want
          </h1>

          <p className="main-description">
            Publish your content automatically to ensure that your content
            <br />
            reaches the right people. Built-in features such as
          </p>

          <ul className="feature-list">
            <li>
              <span className="checkmark">✓</span>
              Best Time to Post
            </li>
            <li>
              <span className="checkmark">✓</span>
              Geolocation
            </li>
            <li>
              <span className="checkmark">✓</span>
              User Tag
            </li>
            <li>
              <span className="checkmark">✓</span>
              Others benefit
            </li>
          </ul>

          <button className="learn-more-btn">
            Learn about scheduled post →
          </button>
        </div>

        <div className="content-right">
          <img
            src={macbookImage}
            alt="MacBook showing schedule interface"
            className="macbook-image"
          />
        </div>
      </div>
    </div>
  );
}

export default Page2;
