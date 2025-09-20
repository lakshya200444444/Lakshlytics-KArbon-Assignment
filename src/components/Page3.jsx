import React, { useState } from "react";
import location from "../assets/page3-sign/location.png";
import growth from "../assets/page3-sign/growth.png";
import health from "../assets/page3-sign/health.png";
import hashtag from "../assets/page3-sign/hashtags.png";
import "../styles/page3.css";

function Page3() {
  const [selectedTile, setSelectedTile] = useState(null);

  const tiles = [
    {
      id: 1,
      image: health,
      alt: "health",
      title: "Hashtag Growth",
      description: "Follow a hashtag growth total posts, videos and images.",
    },
    {
      id: 2,
      image: hashtag,
      alt: "hashtag",
      title: "Influencers by Hashtag",
      description:
        "Identify the most influential people posting with your hashtag.",
    },
    {
      id: 3,
      image: growth,
      alt: "growth",
      title: "Most Influential Post",
      description:
        "See the most influential posts on hashtag you are following on.",
    },
    {
      id: 4,
      image: location,
      alt: "location",
      title: "Hashtag Location",
      description:
        "Visualize where people are posting using your hashtag made.",
    },
  ];

  const handleTileClick = (tileId) => {
    setSelectedTile(selectedTile === tileId ? null : tileId);
  };

  return (
    <div className="page3-container">
      <div className="main-content">
        <h1>Track any hashtag(s) Performance</h1>
        <p>
          Don't waste time on search manual tasks. Let Automation do it for you.
          <br />
          Simplify workflows, reduce errors, and save time.
        </p>
      </div>
      <div className="image-grid">
        <ul>
          {tiles.map((tile) => (
            <li
              key={tile.id}
              className={selectedTile === tile.id ? "selected" : ""}
              onClick={() => handleTileClick(tile.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleTileClick(tile.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-pressed={selectedTile === tile.id}
            >
              <img src={tile.image} alt={tile.alt} />
              <h3>{tile.title}</h3>
              <p>{tile.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Page3;
