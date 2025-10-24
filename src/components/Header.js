import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-title">
          <h1>Notes App</h1>
        </Link>
        
        <nav className="header-nav">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Active Notes
          </Link>
          <Link 
            to="/archived" 
            className={`nav-link ${location.pathname === '/archived' ? 'active' : ''}`}
          >
            Archived Notes
          </Link>
          <Link 
            to="/notes/new" 
            className={`nav-link ${location.pathname === '/notes/new' ? 'active' : ''}`}
          >
            Add Note
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
