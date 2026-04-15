import Badge from '../ui/Badge.jsx';

function toneByCriticality(level) {
  if (level === 'error') return 'danger';
  if (level === 'warning') return 'warning';
  return 'success';
}

export default function LogsTable({ rows }) {
  return (
    <div className="panel glass-card">
      <div className="panel-header">
        <h3>Historial de logs</h3>
        <p>Filtrado por rango, criticidad y búsqueda</p>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Nodo</th>
              <th>Ubicación</th>
              <th>Vatios</th>
              <th>Voltaje</th>
              <th>Status</th>
              <th>Criticidad</th>
              <th>Mensaje</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{new Date(row.timestamp).toLocaleString()}</td>
                <td>{row.node?.name}</td>
                <td>{row.node?.location}</td>
                <td>{Number(row.wattsGenerated).toFixed(2)}</td>
                <td>{Number(row.voltage).toFixed(2)}</td>
                <td>{row.statusCode}</td>
                <td>
                  <Badge tone={toneByCriticality(row.criticality)}>{row.criticality}</Badge>
                </td>
                <td>{row.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
