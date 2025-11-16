import React from "react";
import "./shinyText.css";
const ShinyText = ({ text, speed = 2.5, className = '' }) => {
  return (
    <span className={`shiny-text ${className}`} style={{ '--shine-speed': `${speed}s` }}>
      {text}
    </span>
  );
};

export default ShinyText;