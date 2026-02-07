export default function OddsTable({ odds }) {
    if (!odds || !odds.odds) return null;
  
    return (
      <table style={{ width: "100%", marginTop: "10px" }}>
        <thead>
          <tr>
            <th align="left">Team</th>
            <th align="right">Odds</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(odds.odds).map(([team, ratio]) => (
            <tr key={team}>
              <td>{team}</td>
              <td align="right">1 : {ratio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  