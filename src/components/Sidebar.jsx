import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Users, UserPlus, ClipboardList, Building2,
  Settings, X, BriefcaseBusiness
} from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/add-employee", label: "Add Employee", icon: UserPlus },
  { to: "/tasks", label: "Task Management", icon: ClipboardList }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-overlay" onClick={onClose} aria-label="Close menu" />}
      <aside className={"sidebar " + (open ? "sidebar-open" : "")}>
        <div className="brand">
          <div className="brand-mark"><BriefcaseBusiness size={21} /></div>
          <div><strong>work<span>space</span></strong><small>PEOPLE MANAGEMENT</small></div>
          <button className="mobile-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="side-nav">
          {links.map(item => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} end={item.end} onClick={onClose}>
                <Icon size={19} strokeWidth={1.9} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="nav-caption">PREFERENCES</div>
          <div className="side-static"><Settings size={19} /><span>Settings</span></div>
          <div className="sidebar-help">
            <div className="help-icon">?</div>
            <div><b>Need help?</b><small>Contact your administrator</small></div>
          </div>
          <div className="sidebar-version">EMS Workspace · Demo</div>
        </div>
      </aside>
    </>
  );
}
