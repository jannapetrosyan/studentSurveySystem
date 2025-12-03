import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Plus,
  Home,
  Newspaper,
  MessageCircle,
  User,
  Settings,
  LogOut,
  ChevronDown,
  RefreshCw,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import './Header.css';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
const Header = () => {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <BarChart3 className="logo-icon" />
            <span>{t('header.sss')}</span>
          </Link>
          
          <div className="header-right">
            <nav className="nav">
              <Link
                to="/" 
                className={`nav-link ${isActive('/') ? 'active' : ''}`}
              >
                <Home size={20} />
                {t('dashboard.title')}
              </Link>
              <Link 
                to="/news" 
                className={`nav-link ${isActive('/news') ? 'active' : ''}`}
              >
                <Newspaper size={20} />
                {t('news.title')}
              </Link>
              <Link 
                to="/chat" 
                className={`nav-link ${isActive('/chat') ? 'active' : ''}`}
              >
                <MessageCircle size={20} />
                {t('chat.title')}
              </Link>
              <Link 
                to="/create-survey" 
                className={`nav-link ${isActive('/create-survey') ? 'active' : ''}`}
              >
                <Plus size={20} />
                {t('createSurvey.pageTitle')}
              </Link>
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
                >
                  <ShieldCheck size={20} />
                  {t('header.adminConsole')}
                </Link>
              )}
              {user?.role === 'lecturer' && (
                <Link
                  to="/lecturer"
                  className={`nav-link ${isActive('/lecturer') ? 'active' : ''}`}
                >
                  <GraduationCap size={20} />
                  {t('header.lecturerConsole')}
                </Link>
              )}
            </nav>

            <div className="account-menu" ref={dropdownRef}>
              <button 
                className="account-button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <div className="account-avatar">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="avatar" className="account-avatar-image" />
                  ) : (
                    <User size={20} />
                  )}
                </div>
                <span className="account-name">
                  {user ? `${user.firstName} ${user.lastName}` : t('header.fullName')}
                </span>
                <ChevronDown size={16} className={`chevron ${isDropdownOpen ? 'open' : ''}`} />
              </button>

              {isDropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="user-info">
                      <div className="user-avatar">
                        <User size={24} />
                      </div>
                      <div className="user-details">
                        <div className="user-name">
                          {user ? `${user.firstName} ${user.lastName}` : t('header.fullName')}
                        </div>
                        <div className="user-email">{user?.email || 'ashughyan.sergey@university.edu'}</div>
                        {user && (
                          <div className="user-role">
                            {t(`header.roleLabels.${user.role}`)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="dropdown-divider"></div>
                  
                  <div className="dropdown-items">
                    <Link to="/account" className="dropdown-item">
                      <User size={18} />
                      <span>{t('accountPage.title')}</span>
                    </Link>
                    <Link to="/settings" className="dropdown-item">
                      <Settings size={18} />
                      <span>{t('settings.title')}</span>
                    </Link>
                  </div>
                  
                  <div className="dropdown-divider"></div>
                  
                  <div className="dropdown-items">
                    <Link 
                      to="/login" 
                      className="dropdown-item"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <RefreshCw size={18} />
                      <span>{t('header.switchAccount')}</span>
                    </Link>
                    <button
                      className="dropdown-item logout"
                      onClick={() => {
                        logout();
                        navigate('/login');
                        setIsDropdownOpen(false);
                      }}
                    >
                      <LogOut size={18} />
                      <span>{t('header.signOut')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
