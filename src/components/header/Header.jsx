import React from 'react';
import Container from '../container/Container';

const Header = () => {
  return (
    <Container>
      <div className="navbar bg-base-100">
        {/* Navbar Start: Logo + Mobile Dropdown */} 
        <div className="navbar-start">
          <div className="dropdown">
            {/* Mobile menu button */}
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            {/* Mobile Dropdown Menu */} 
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li><a>Home</a></li>
              <li><a>FAQ</a></li>
              <li><a>Changelog</a></li>
              <li><a>Blog</a></li>
              <li><a>Download</a></li>
              <li><a>Contact</a></li>
              <li>
                <a className="btn-gradient text-white">
                  <span>+</span> New Ticket
                </a>
              </li>
            </ul>
          </div>

          {/* Logo */}
          <a href="#" className="font-bold">
            CS — Ticket System
          </a>
        </div>

        {/* Navbar End: Desktop Menu */}
        <div className="navbar-end hidden lg:flex">
          <ul className="menu menu-horizontal px-0.5">
            <li><a>Home</a></li>
            <li><a>FAQ</a></li>
            <li><a>Changelog</a></li>
            <li><a>Blog</a></li>
            <li><a>Download</a></li>
            <li><a>Contact</a></li>
            <li>
              <a className="btn-gradient text-white">
                <span>+</span> New Ticket
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Container>
  );
};

export default Header;
