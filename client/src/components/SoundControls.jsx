
const SoundControls = ({ soundSettings, onVolumeChange }) => {
  return (
    <div style={styles.controls_container}>
      <h3 style={styles.controls_title}>🔊 Sound Settings</h3>

      <div style={styles.control_row}>
        <label style={styles.label}>
          🌧️ Rain Volume: {soundSettings.rain_volume}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={soundSettings.rain_volume}
          onChange={(e) => onVolumeChange('rain_volume', parseInt(e.target.value))}
          style={styles.slider}
        />
      </div>

      <div style={styles.control_row}>
        <label style={styles.label}>
          🎵 Music Volume: {soundSettings.music_volume}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={soundSettings.music_volume}
          onChange={(e) => onVolumeChange('music_volume', parseInt(e.target.value))}
          style={styles.slider}
        />
      </div>

      <div style={styles.control_row}>
        <label style={styles.label}>
          🌌 Ambient Volume: {soundSettings.ambient_volume}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={soundSettings.ambient_volume}
          onChange={(e) => onVolumeChange('ambient_volume', parseInt(e.target.value))}
          style={styles.slider}
        />
      </div>
    </div>
  );
};

const styles = {
  controls_container: {
    marginTop: '2rem',
    padding: '1.5rem',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px',
  },
  controls_title: {
    fontSize: '1rem',
    marginBottom: '1rem',
    color: '#333',
  },
  control_row: {
    marginBottom: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#333',
  },
  slider: {
    width: '100%',
    height: '6px',
    borderRadius: '3px',
    background: '#ddd',
    outline: 'none',
    WebkitAppearance: 'none',
  },
};

export default SoundControls;
