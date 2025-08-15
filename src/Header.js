import React from 'react';

const Header = () => {
  return (
    <div>
      <div className="top-left-btn">
        <span>EN</span>
      </div>
      
      <div className="top-right-btn">
        <i className="fas fa-bell notification-icon"></i>
      </div>

      <div className="logo">
        <img src="/logo.png" alt="Logo" />
      </div>
    </div>
  );
};

export default Header;