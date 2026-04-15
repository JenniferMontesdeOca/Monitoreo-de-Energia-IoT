import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = {
  online: '#22c55e',
  offline: '#64748b',
  alert: '#ef4444',
};

export default function StatusDonutChart({ data }) {
  return (
    <div className="panel glass-card">
      <div className="panel-header">
        <h3>Estado de nodos</h3>
        <p>Distribución actual</p>
      </div>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} innerRadius={70} outerRadius={100} dataKey="value" nameKey="name" paddingAngle={3}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name] || '#38bdf8'} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
