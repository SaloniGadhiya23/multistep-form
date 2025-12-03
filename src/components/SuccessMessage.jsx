import React from "react";
import "../styles/form.css";

export default function SuccessMessage() {
  return (
    <div className="success-container">
      <div className="success-box scale-in">
        <h2>🎉 Form Submitted Successfully!</h2>
        <p>Thank you for completing the form.</p>
      </div>
    </div>
  );
}
