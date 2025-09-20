import "../styles/page1.css";
import barPage from "../assets/bar-page.png";
function Page1() {
  return (
    <div className="page1-content">
      <div className="page1-text">
        <h1>
          We help you
          <br /> grow your business
          <br /> faster
        </h1>
      </div>
      <img src={barPage} alt="Bar Page" className="bar-page1" />
      <div>
        <p className="page1-para">
          Lakshylytics is the Instagram analytics platform teams use to stay
          <br /> focused on the goals, track engagement for report your
          <br /> business.
          <br />
        </p>
      </div>
      <div className="page1-buttons">
        <button className="page1-primary">See how it works</button>
        <button className=" page1-secondary">Get a free demo →</button>
      </div>
    </div>
  );
}

export default Page1;
