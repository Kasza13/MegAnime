import React from "react";
import "./Blossom.css";

const Blossom = ({ left = 20, size = 25, duration = 5 }) => {
  return (
    <div
      className="blossom"
      style={{
        left: `${left}%`,
        width: `${size}px`,
        height: `${size}px`,
        animationDuration: `${duration}s`,
        top: 0
      }}
    >
      {/* Pixeles virág: 4 levél körbe, 1 középen */}
      <div className="petal" style={{ top: 0, left: "50%" }}></div>
      <div className="petal" style={{ top: "50%", left: 0 }}></div>
      <div className="petal" style={{ top: "50%", left: "100%" }}></div>
      <div className="petal" style={{ top: "100%", left: "50%" }}></div>
      <div className="center"></div>
    </div>
  );
};

export default Blossom;
