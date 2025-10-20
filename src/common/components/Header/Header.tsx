import React from "react";
import { Link } from "react-router-dom";

import './index.scss';

import Logo from '../../../assets/images/logo.png';
import NoteIcon from '../../../assets/icons/note.png';
import MedalIcon from '../../../assets/icons/medal.png';
import NotificationIcon from '../../../assets/icons/notification.png';
import MenuIcon from '../../../assets/icons/menu.png';

const Header: React.FC = () => {
  return (
    <header className="app-header">
      <div className="header-inner">
        <Link to="/" className="brand">
          <img
            src={Logo}
            alt="Healthy"
            className="brand-mark"
          />
        </Link>

        <nav className="main-nav" aria-label="Main">
          <Link to="/" className="nav-item">
            <img
              src={NoteIcon}
              alt=""
              aria-hidden="true"
              className="nav-icon"
            />
            <span className="nav-label">自分の記録</span>
          </Link>

          <Link to="/" className="nav-item">
            <img
              src={MedalIcon}
              alt=""
              aria-hidden="true"
              className="nav-icon"
            />
            <span className="nav-label">チャレンジ</span>
          </Link>

          <Link to="/" className="nav-item has-badge">
            <img
              src={NotificationIcon}
              alt=""
              aria-hidden="true"
              className="nav-icon"
            />
            <span className="nav-label">お知らせ</span>
            <span className="badge">1</span>
          </Link>
        </nav>

        <button className="hamburger" aria-label="Open menu">
          <img src={MenuIcon} alt="" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};

export default React.memo(Header);
