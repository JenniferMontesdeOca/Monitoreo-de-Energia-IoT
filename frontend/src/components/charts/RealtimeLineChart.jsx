import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export default function RealtimeLineChart({ data, title }) {
  return (
    <div className="panel glass-card">
      <div className="panel-header">
        <h3>{title}</h3>
        <p>Últimos 5 minutos</p>
      </div>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#20324f" />
            <XAxis dataKey="timeLabel" stroke="#8ea6c9" />
            <YAxis stroke="#8ea6c9" />
            <Tooltip />
            <Line type="monotone" dataKey="wattsGenerated" stroke="#38bdf8" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
