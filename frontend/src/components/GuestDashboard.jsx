import { useEffect, useState } from "react";

export default function GuestDashboard() {
  const [odds, setOdds] = useState({});

  useEffect(() => {
    const ws = new WebSocket("ws://BACKEND_PUBLIC_IP:8000/ws/odds/1");
    ws.onmessage = e => setOdds(JSON.parse(e.data));
    return () => ws.close();
  }, []);

  return (
    <div>
      <h2>Live Odds</h2>
      <pre>{JSON.stringify(odds, null, 2)}</pre>
    </div>
  );
}
