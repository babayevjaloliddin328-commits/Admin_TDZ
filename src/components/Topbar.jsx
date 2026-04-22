import React from 'react';

const Topbar = React.memo(function Topbar({ userName, onLogout }) {
  return (
    <div className="topbar">
      <div>
        <div className="topbar-title">Admin Panel</div>
        <div className="topbar-user">{userName}</div>
      </div>
      <button className="logout-btn" onClick={onLogout} type="button">
        Logout
      </button>
    </div>
  );
});

export default Topbar;
