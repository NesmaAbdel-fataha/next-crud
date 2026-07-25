"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar({ authButton }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(true);

  const isActive = (path) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  const toggleNav = () => setCollapsed((prev) => !prev);
  const closeNav = () => setCollapsed(true);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm" aria-label="Main navigation">
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/" onClick={closeNav}>
          <span aria-hidden="true" className="me-2">👥</span>
          Users App
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          aria-expanded={!collapsed}
          aria-label="Toggle navigation"
          onClick={toggleNav}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${collapsed ? "" : "show"}`}>
          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-2 gap-lg-3 mt-2 mt-lg-0 w-100">
            <ul className="navbar-nav me-auto gap-1">
              <li className="nav-item">
                <Link
                  className={`nav-link transition-base ${isActive("/") ? "active" : ""}`}
                  href="/"
                  onClick={closeNav}
                  aria-current={isActive("/") ? "page" : undefined}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link transition-base ${isActive("/users") ? "active" : ""}`}
                  href="/users"
                  onClick={closeNav}
                  aria-current={isActive("/users") ? "page" : undefined}
                >
                  Users
                </Link>
              </li>
            </ul>
            <div className="d-flex align-items-center gap-2">
              <Link
                className="btn btn-primary btn-sm transition-base"
                href="/users/add"
                onClick={closeNav}
              >
                <span aria-hidden="true" className="me-1">+</span>
                Add User
              </Link>
              {authButton}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
