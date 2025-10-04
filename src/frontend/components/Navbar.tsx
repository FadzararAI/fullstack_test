import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/client';

const Navbar: React.FC = () => {
  const { user, setUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      setUser(null);
      navigate('/login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  return (
    <nav className="nav">
      <div className="nav-content">
        <div>
          <Link to="/">Product Manager</Link>
          {isAuthenticated && <Link to="/products">Products</Link>}
        </div>
        <div>
          {isAuthenticated ? (
            <>
              <span style={{ marginRight: '20px' }}>{user?.email}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
