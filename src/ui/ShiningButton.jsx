import React from "react";
import "./ShiningButton.css";

function ShiningButton({ children }) {
  return <button className="custom-shining-button">{children}</button>;
}

export default ShiningButton;
