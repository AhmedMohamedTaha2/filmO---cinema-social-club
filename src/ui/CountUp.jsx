import React from "react";

export default function CountUp({ to, from = 0, className = "" }) {
  return <span className={`${className}`}>{to}</span>;
}
