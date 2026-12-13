import React from "react";
import { Bell, Menu, Search } from "lucide-react";

export default function Navbar({ onMenu, onLogout }) {
  return (
    <header className="topbar">
      <button className="menu-toggle" onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
      <div className="top-search"><Search size={17} /><span>Employee Management Workspace</span></div>
      <div className="top-actions">
        <button className="icon-button" title="Notifications"><Bell size={19} /><i /></button>
        <div className="top-divider" />
        <div className="admin-profile">
          <div className="avatar admin-avatar">AD</div>
          <div className="admin-info"><b>Admin</b><small>Administrator</small></div>
        </div>
        <button className="logout-link" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}
