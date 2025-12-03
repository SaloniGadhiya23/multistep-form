import React from "react";
import "../styles/form.css";

export default function ProgressBar({ step }) {
  const width = (step / 3) * 100;

  return (
    <div className="progress-container">
      <div className="progress-bar" style={{ width: `${width}%` }}></div>
    </div>
  );
}
