import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = React.memo(function Sidebar({ navItems }) {
  return (
    <div className="sidebar">
      <div className="sidebar-title">Admin Panel</div>
      <div className="sidebar-links">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'sidebar-link active' : 'sidebar-link')}
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
});

export default Sidebar;
