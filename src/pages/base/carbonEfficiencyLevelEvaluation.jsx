import React from "react";
import "./carbonEfficiencyLevelEvaluation.css";

const max = 30;
const value = 24;

export default function CarbonEfficiencyLevelEvaluation() {
  const percent = (value / max) * 100;

  return (
    <div className="cel-container">
      <div className="cel-header">
        <span className="cel-icon">
          {/* 可替换为SVG或图片 */}
          <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#e6b6b6" opacity="0.4"/><circle cx="16" cy="16" r="10" fill="#e6b6b6" opacity="0.7"/></svg>
        </span>
        <span className="cel-index">1.</span>
        <span className="cel-title">碳排放效率指数</span> 
        <span className="cel-max">{max}</span>
      </div>
      <div className="cel-bar-wrapper">
        <div className="cel-bar-bg"></div>
        <div className="cel-bar-fg" style={{ width: `${percent}%` }}></div>
        <div
          className="cel-bar-value"
          style={{ left: `calc(${percent}% - 20px)` }}
        >
          {value}
        </div>
      </div>
    </div>
  );
}
