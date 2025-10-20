import React, { memo } from 'react';
import './index.scss';

type HexButtonProps = {
  icon: string;
  text: string;
  onClick?: () => void;
};

const HexButton: React.FC<HexButtonProps> = ({ icon, text, onClick }) => {
  return (
    <button className="hex-button" onClick={onClick}>
      <div className="hex-shape">
        <img src={icon} alt="" className="hex-icon" />
        <span className="hex-text">{text}</span>
      </div>
    </button>
  );
};

export default memo(HexButton);
