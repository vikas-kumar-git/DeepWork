import { useEffect, useState } from 'react';
import { analyticsAPI } from '../services/api';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [gamification, setGamification] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await analyticsAPI.getDashboard();
      const { analytics: analyticsData, gamification: gamificationData } =
        response.data.dashboard;
      setAnalytics(analyticsData);
      setGamification(gamificationData);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>Error: {error}</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>📊 Your Dashboard</h1>

        {/* Gamification Section */}
        <div style={styles.card}>
          <h2 style={styles.card_title}>🎮 Gamification</h2>
          <div style={styles.stats_grid}>
            <div style={styles.stat}>
              <div style={styles.stat_value}>{gamification?.level || 1}</div>
              <div style={styles.stat_label}>Level</div>
            </div>
            <div style={styles.stat}>
              <div style={styles.stat_value}>{gamification?.xp_points || 0}</div>
              <div style={styles.stat_label}>XP Points</div>
            </div>
          </div>

          {gamification?.badges && gamification.badges.length > 0 && (
            <div style={styles.badges_section}>
              <h3>🏆 Badges Earned</h3>
              <div style={styles.badges}>
                {gamification.badges.map((badge, index) => (
                  <div key={index} style={styles.badge}>
                    ⭐ {badge.name.replace(/_/g, ' ')}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Analytics Section */}
        <div style={styles.card}>
          <h2 style={styles.card_title}>📈 Analytics</h2>
          <div style={styles.stats_grid}>
            <div style={styles.stat}>
              <div style={styles.stat_value}>{analytics?.total_sessions || 0}</div>
              <div style={styles.stat_label}>Total Sessions</div>
            </div>
            <div style={styles.stat}>
              <div style={styles.stat_value}>{analytics?.sessions_completed || 0}</div>
              <div style={styles.stat_label}>Completed</div>
            </div>
            <div style={styles.stat}>
              <div style={styles.stat_value}>{analytics?.total_focus_time || 0}</div>
              <div style={styles.stat_label}>Total Focus (min)</div>
            </div>
            <div style={styles.stat}>
              <div style={styles.stat_value}>
                {analytics?.average_session_duration
                  ? parseFloat(analytics.average_session_duration).toFixed(1)
                  : 0}
              </div>
              <div style={styles.stat_label}>Avg Session (min)</div>
            </div>
            <div style={styles.stat}>
              <div style={styles.stat_value}>{analytics?.current_streak || 0}</div>
              <div style={styles.stat_label}>Current Streak</div>
            </div>
            <div style={styles.stat}>
              <div style={styles.stat_value}>{analytics?.longest_streak || 0}</div>
              <div style={styles.stat_label}>Longest Streak</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={styles.action_buttons}>
          <button onClick={() => onNavigate('focus')} style={styles.focus_btn}>
            🚀 Start New Session
          </button>
          <button onClick={fetchDashboard} style={styles.refresh_btn}>
            🔄 Refresh
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '2rem 1rem',
  },
  content: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  title: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: '2rem',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
  },
  card_title: {
    fontSize: '1.3rem',
    marginBottom: '1.5rem',
    color: '#1a1a2e',
  },
  stats_grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '1rem',
  },
  stat: {
    backgroundColor: '#f5f5f5',
    padding: '1.5rem',
    borderRadius: '8px',
    textAlign: 'center',
  },
  stat_value: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  stat_label: {
    fontSize: '0.85rem',
    color: '#666',
    marginTop: '0.5rem',
  },
  badges_section: {
    marginTop: '2rem',
    paddingTop: '2rem',
    borderTop: '1px solid #eee',
  },
  badges: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginTop: '1rem',
  },
  badge: {
    backgroundColor: '#fff3cd',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    border: '1px solid #ffc107',
  },
  action_buttons: {
    display: 'flex',
    gap: '1rem',
    marginTop: '2rem',
  },
  focus_btn: {
    flex: 1,
    padding: '1rem',
    backgroundColor: '#27ae60',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  refresh_btn: {
    flex: 1,
    padding: '1rem',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  loading: {
    color: '#fff',
    textAlign: 'center',
    paddingTop: '5rem',
  },
  error: {
    color: '#fff',
    textAlign: 'center',
    paddingTop: '5rem',
    backgroundColor: '#e74c3c',
    padding: '2rem',
    borderRadius: '10px',
  },
};

export default Dashboard;
