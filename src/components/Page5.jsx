import React from "react";
import profiles from "../assets/page5/profiles.png";
import "../styles/page5.css";

function Page5() {
  return (
    <div className="page5-container">
      <div className="page5-main-content">
        <div className="page5-left-content">
          <h1 className="page5-heading">
            Grow your brand presence on social
            <br /> media 😍
          </h1>
          <p className="page5-subtitle">Join with more 1200+ happy customers</p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignContent: "center",
            }}
          >
            <img src={profiles} alt="profiles" className="page5-profiles" />
            <p className="page5-others">
              <u>and others</u>
            </p>
          </div>
        </div>
        <div className="page5-button-container">
          <button className="page5-button">Get your trial now</button>
        </div>
      </div>
    </div>
  );
}

export default Page5;
