import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/dashboard" style={styles.logo}>
          🧠 DeepWork
        </Link>
        <div style={styles.nav_items}>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" style={styles.nav_link}>
                📊 Dashboard
              </Link>
              <Link to="/focus" style={styles.nav_link}>
                ⏱️ Focus
              </Link>
              <span style={styles.user_name}>{user?.name}</span>
              <button onClick={logout} style={styles.logout_btn}>
                Logout
              </button>
            </>
          ) : null}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: '1rem 0',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#fff',
    textDecoration: 'none',
    cursor: 'pointer',
  },
  nav_items: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  },
  nav_link: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'color 0.3s',
    cursor: 'pointer',
  },
  user_name: {
    fontSize: '0.95rem',
  },
  logout_btn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
};

export default Navbar;
