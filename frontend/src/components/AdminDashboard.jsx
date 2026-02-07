import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export default function AdminDashboard() {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [odds, setOdds] = useState({});
  const [ws, setWs] = useState(null);

  // Fetch matches
  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    const res = await axios.get(`${API_BASE}/matches`);
    setMatches(res.data);
  };

  // Open WebSocket when match selected
  useEffect(() => {
    if (!selectedMatch) return;

    if (ws) ws.close();

    const socket = new WebSocket(
      `ws://${window.location.hostname}:8000/ws/odds/${selectedMatch.id}`
    );

    socket.onmessage = (event) => {
      setOdds(JSON.parse(event.data));
    };

    setWs(socket);

    return () => socket.close();
  }, [selectedMatch]);

  const lockMatch = async (id) => {
    await axios.post(`${API_BASE}/match/${id}/close`);
    fetchMatches();
  };

  const settleMatch = async (id) => {
    const team = prompt("Enter winning team:");
    if (!team) return;

    await axios.post(
      `${API_BASE}/match/${id}/settle`,
      null,
      { params: { winning_team: team } }
    );

    fetchMatches();
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>🧑‍💼 Admin Dashboard</h1>

      <div style={styles.grid}>
        {/* MATCH LIST */}
        <div style={styles.card}>
          <h2>Matches</h2>

          {matches.map((m) => (
            <div
              key={m.id}
              style={{
                ...styles.matchItem,
                borderColor:
                  selectedMatch?.id === m.id ? "#22c55e" : "#1f2933",
              }}
              onClick={() => setSelectedMatch(m)}
            >
              <div>
                <strong>{m.name}</strong>
                <div style={styles.small}>Status: {m.status}</div>
              </div>

              <div style={styles.actions}>
                {m.status === "OPEN" && (
                  <button
                    style={styles.lockBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      lockMatch(m.id);
                    }}
                  >
                    Lock
                  </button>
                )}

                {m.status !== "SETTLED" && (
                  <button
                    style={styles.settleBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      settleMatch(m.id);
                    }}
                  >
                    Settle
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* LIVE ODDS */}
        <div style={styles.card}>
          <h2>Live Odds</h2>

          {!selectedMatch && (
            <p style={styles.small}>Select a match to view odds</p>
          )}

          {selectedMatch && (
            <>
              <p>
                <strong>{selectedMatch.name}</strong>
              </p>

              <div style={styles.stats}>
                <div>Total Pool: ${odds.total_pool || 0}</div>
                <div>Admin Profit: ${odds.admin_fee || 0}</div>
                <div>Winning Pool: ${odds.winning_pool || 0}</div>
              </div>

              <hr style={styles.hr} />

              {odds.odds &&
                Object.entries(odds.odds).map(([team, ratio]) => (
                  <div key={team} style={styles.oddRow}>
                    <span>{team}</span>
                    <strong>1 : {ratio}</strong>
                  </div>
                ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================== STYLES ================== */

const styles = {
  page: {
    padding: "30px",
    background: "#020617",
    minHeight: "100vh",
    color: "#e5e7eb",
    fontFamily: "Inter, sans-serif",
  },
  title: {
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  card: {
    background: "#0f172a",
    borderRadius: "14px",
    padding: "20px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
  },
  matchItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "14px",
    border: "1px solid #1f2933",
    borderRadius: "10px",
    marginBottom: "12px",
    cursor: "pointer",
  },
  actions: {
    display: "flex",
    gap: "8px",
  },
  lockBtn: {
    background: "#ef4444",
    border: "none",
    borderRadius: "8px",
    padding: "6px 10px",
    color: "white",
    cursor: "pointer",
  },
  settleBtn: {
    background: "#22c55e",
    border: "none",
    borderRadius: "8px",
    padding: "6px 10px",
    color: "#022c22",
    cursor: "pointer",
  },
  oddRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #1f2933",
  },
  stats: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },
  small: {
    fontSize: "12px",
    color: "#9ca3af",
  },
  hr: {
    borderColor: "#1f2933",
    margin: "12px 0",
  },
};
