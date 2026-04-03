
const Timer = ({ minutes, seconds, progress, isRunning }) => {
  return (
    <div style={styles.timer_container}>
      <div style={styles.progress_ring}>
        <svg width="200" height="200" style={styles.svg}>
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="8"
          />
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#3498db"
            strokeWidth="8"
            strokeDasharray={`${565.48 * (progress / 100)} 565.48`}
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-dasharray 0.5s ease' }}
          />
        </svg>
        <div style={styles.timer_display}>
          <div style={styles.time}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <div style={styles.status}>
            {isRunning ? '⏱️ In Progress' : '⏸️ Paused'}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  timer_container: {
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '2rem',
  },
  progress_ring: {
    position: 'relative',
  },
  svg: {
    transform: 'scaleX(-1)',
  },
  timer_display: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
  },
  time: {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  status: {
    fontSize: '0.9rem',
    color: '#666',
    marginTop: '0.5rem',
  },
};

export default Timer;
