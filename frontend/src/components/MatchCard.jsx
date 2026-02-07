export default function MatchCard({ match, onSelect, children }) {
    return (
      <div
        onClick={() => onSelect(match)}
        style={{
          border: "1px solid #1f2933",
          padding: "14px",
          borderRadius: "12px",
          marginBottom: "12px",
          cursor: "pointer",
          background: "#020617",
        }}
      >
        <strong>{match.name}</strong>
        <div style={{ fontSize: "12px", color: "#9ca3af" }}>
          Status: {match.status}
        </div>
  
        {children}
      </div>
    );
  }
  