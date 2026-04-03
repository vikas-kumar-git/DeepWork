
const ModeSelector = ({ selectedEnvironment, selectedMusic, onEnvironmentChange, onMusicChange }) => {
  const environments = ['rain', 'cafe', 'night'];
  const musicTypes = ['lofi', 'white noise', 'classical'];

  return (
    <div style={styles.selector_container}>
      <div style={styles.mode_section}>
        <h3 style={styles.mode_title}>🌍 Environment</h3>
        <div style={styles.button_group}>
          {environments.map((env) => (
            <button
              key={env}
              onClick={() => onEnvironmentChange(env)}
              style={{
                ...styles.mode_button,
                ...(selectedEnvironment === env ? styles.mode_button_active : {}),
              }}
            >
              {env.charAt(0).toUpperCase() + env.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.mode_section}>
        <h3 style={styles.mode_title}>🎵 Music Type</h3>
        <div style={styles.button_group}>
          {musicTypes.map((music) => (
            <button
              key={music}
              onClick={() => onMusicChange(music)}
              style={{
                ...styles.mode_button,
                ...(selectedMusic === music ? styles.mode_button_active : {}),
              }}
            >
              {music.charAt(0).toUpperCase() + music.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  selector_container: {
    marginTop: '2rem',
    padding: '1.5rem',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px',
  },
  mode_section: {
    marginBottom: '1.5rem',
  },
  mode_title: {
    fontSize: '1rem',
    marginBottom: '1rem',
    color: '#333',
  },
  button_group: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  mode_button: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#fff',
    border: '2px solid #ddd',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    transition: 'all 0.3s ease',
  },
  mode_button_active: {
    backgroundColor: '#3498db',
    color: '#fff',
    borderColor: '#3498db',
  },
};

export default ModeSelector;
