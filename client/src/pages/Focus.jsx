import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ModeSelector from '../components/ModeSelector';
import SoundControls from '../components/SoundControls';
import Timer from '../components/Timer';
import { useTimer } from '../hooks/useTimer';
import { sessionAPI } from '../services/api';

const Focus = () => {
  const navigate = useNavigate();
  const [duration, setDuration] = useState(25); // Default 25 minutes
  const [sessionStarted, setSessionStarted] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [selectedEnvironment, setSelectedEnvironment] = useState('rain');
  const [selectedMusic, setSelectedMusic] = useState('lofi');
  const [soundSettings, setSoundSettings] = useState({
    rain_volume: 50,
    music_volume: 50,
    ambient_volume: 50,
  });

  const timer = useTimer(duration);

  const handleStartSession = async () => {
    try {
      const response = await sessionAPI.startSession({
        duration,
        environment: selectedEnvironment,
        music_type: selectedMusic,
        sound_settings: soundSettings,
      });
      setSessionId(response.data.session.id);
      setSessionStarted(true);
      timer.start();
    } catch (error) {
      alert('Failed to start session: ' + error.message);
    }
  };

  const handleEndSession = async () => {
    try {
      await sessionAPI.endSession({
        session_id: sessionId,
      });
      setSessionStarted(false);
      setSessionId(null);
      timer.reset();
      alert('🎉 Session completed! You earned XP!');
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to end session: ' + error.message);
    }
  };

  useEffect(() => {
    if (timer.timeLeft === 0 && sessionStarted) {
      handleEndSession();
    }
  }, [timer.timeLeft, sessionStarted]);

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>⏱️ Focus Session</h1>

        <Timer
          minutes={timer.minutes}
          seconds={timer.seconds}
          progress={timer.progress}
          isRunning={timer.isRunning}
        />

        {!sessionStarted ? (
          <>
            <div style={styles.duration_selector}>
              <label style={styles.label}>Duration (minutes)</label>
              <input
                type="number"
                min="1"
                max="120"
                value={duration}
                onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 1))}
                style={styles.duration_input}
              />
            </div>

            <ModeSelector
              selectedEnvironment={selectedEnvironment}
              selectedMusic={selectedMusic}
              onEnvironmentChange={setSelectedEnvironment}
              onMusicChange={setSelectedMusic}
            />

            <SoundControls
              soundSettings={soundSettings}
              onVolumeChange={(key, value) =>
                setSoundSettings((prev) => ({
                  ...prev,
                  [key]: value,
                }))
              }
            />

            <button onClick={handleStartSession} style={styles.start_btn}>
              🚀 Start Focus Session
            </button>
          </>
        ) : (
          <div style={styles.session_controls}>
            <button onClick={timer.pause} style={styles.control_btn}>
              {timer.isRunning ? '⏸️ Pause' : '▶️ Resume'}
            </button>
            <button onClick={handleEndSession} style={styles.end_btn}>
              ⏹️ End Session
            </button>
          </div>
        )}

        <button onClick={() => navigate('/dashboard')} style={styles.back_btn}>
          📊 Go to Dashboard
        </button>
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
    maxWidth: '600px',
    margin: '0 auto',
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '2rem',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
  },
  title: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  duration_selector: {
    marginTop: '2rem',
    textAlign: 'center',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontSize: '0.95rem',
    fontWeight: '500',
  },
  duration_input: {
    padding: '0.5rem',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: '5px',
    width: '80px',
    textAlign: 'center',
  },
  start_btn: {
    width: '100%',
    padding: '1rem',
    marginTop: '2rem',
    backgroundColor: '#27ae60',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  session_controls: {
    display: 'flex',
    gap: '1rem',
    marginTop: '2rem',
  },
  control_btn: {
    flex: 1,
    padding: '1rem',
    backgroundColor: '#f39c12',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  end_btn: {
    flex: 1,
    padding: '1rem',
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  },
  back_btn: {
    width: '100%',
    padding: '0.75rem',
    marginTop: '1rem',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '0.95rem',
    cursor: 'pointer',
  },
};

export default Focus;
