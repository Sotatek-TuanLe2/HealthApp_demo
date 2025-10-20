import React from 'react';
import './style.scss';

type ProgressProps = {
  progress: number;
  date?: string;
};

const Progress: React.FC<ProgressProps> = ({ progress, date = '05/21' }) => {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="progress-container">
      <div className="progress-background" />
      <svg
        className="progress-ring"
        width="200"
        height="200"
        viewBox="0 0 200 200"
      >
        <circle
          className="progress-ring-bg"
          stroke="rgba(255,255,255,0.4)"
          fill="transparent"
          strokeWidth="4"
          r={radius}
          cx="100"
          cy="100"
        />
        <circle
          className="progress-ring-bar"
          stroke="#FFCC21"
          fill="transparent"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          r={radius}
          cx="100"
          cy="100"
        />
      </svg>

      <div className="progress-text">
        <span>{date}</span>
        <span>{progress}%</span>
      </div>
    </div>
  );
};

export default React.memo(Progress);
