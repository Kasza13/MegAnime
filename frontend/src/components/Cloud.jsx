import React from "react";
import "./Cloud.css";

const Cloud = ({ top = 50, duration = 20, delay = 0 }) => {
  return (
    <div
      className="cloud"
      style={{
        top: `${top}px`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    ></div>
  );
};

export default Cloud;
