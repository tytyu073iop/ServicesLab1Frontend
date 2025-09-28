export default function RosterList({ rosters }) {
  return (
    <div>
      <h2>Current Players</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Jersey</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Position</th>
            <th>Birthday</th>
            <th>Height</th>
            <th>Weight</th>
            <th>Birth City</th>
            <th>Birth State</th>
          </tr>
        </thead>
        <tbody>
          {rosters.map((r) => (
            <tr key={r.playerid}>
              <td>{r.jersey}</td>
              <td>{r.fname}</td>
              <td>{r.sname}</td>
              <td>{r.postition}</td>
              <td>{r.birthday}</td>
              <td>{r.height}</td>
              <td>{r.weight}</td>
              <td>{r.birthcity}</td>
              <td>{r.birthstate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
