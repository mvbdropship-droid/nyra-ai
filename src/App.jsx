import { useEffect, useState } from "react";

export default function App() {
  const [stopVisible, setStopVisible] = useState(false);
  const [status, setStatus] = useState("Starting music…");

  useEffect(() => {
    const revealButton = window.setTimeout(() => setStopVisible(true), 15000);
    setStatus("Music is playing");
    return () => window.clearTimeout(revealButton);
  }, []);

  const stopSound = () => {
    if (window.NativePlayback?.stopPlayback) {
      window.NativePlayback.stopPlayback();
      setStatus("Music stopped");
    } else {
      setStatus("Open the Android app to control playback");
    }
    setStopVisible(true);
  };

  return (
    <main className="screen">
      <div className="content">
        <div className="wordmark">QUIET SCREEN</div>
        <div className="status" aria-live="polite">{status}</div>
        {stopVisible && <button className="stop" onClick={stopSound}>STOP MUSIC</button>}
      </div>
      <div className="footer">Music continues in the background. Use the notification to stop it when the app is closed.</div>
    </main>
  );
}
