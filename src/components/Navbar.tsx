import React, { useState } from 'react';
import { Menu, Bell, User, Search, LogOut, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import './Navbar.css';

interface NavbarProps {
  toggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleSidebar }) => {
  const { authState, logout } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setUserMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="menu-button" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <div className="navbar-brand">
          <h1>RetailFlow</h1>
          <span>Inventory Management</span>
        </div>
      </div>
      
      <div className="navbar-center">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search products, orders, suppliers..."
            className="search-input"
          />
        </div>
      </div>
      
      <div className="navbar-right">
        <button className="nav-icon-button">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>
        <div className="user-menu-container">
          <button 
            className="user-menu" 
            onClick={() => setUserMenuOpen(!userMenuOpen)}
          >
            <User size={20} />
            <span>{authState.user?.name || 'User'}</span>
            <ChevronDown size={16} />
          </button>
          
          {userMenuOpen && (
            <div className="user-dropdown">
              <div className="user-info">
                <div className="user-name">{authState.user?.name}</div>
                <div className="user-email">{authState.user?.email}</div>
              </div>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item">
                <Settings size={16} />
                <span>Settings</span>
              </button>
              <button className="dropdown-item logout" onClick={handleLogout}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
