import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function GenerationBarChart({ data }) {
  return (
    <div className="panel glass-card">
      <div className="panel-header">
        <h3>Generación histórica</h3>
        <p>Comparativa agregada por día o mes</p>
      </div>
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#20324f" />
            <XAxis dataKey="label" stroke="#8ea6c9" />
            <YAxis stroke="#8ea6c9" />
            <Tooltip />
            <Bar dataKey="total" fill="#22c55e" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
