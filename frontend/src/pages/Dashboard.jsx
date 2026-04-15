import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { api } from '../api/axios.js';
import { useSocket } from '../hooks/useSocket.js';
import Header from '../components/layout/Header.jsx';
import FiltersBar from '../components/layout/FiltersBar.jsx';
import KpiCard from '../components/cards/KpiCard.jsx';
import RealtimeLineChart from '../components/charts/RealtimeLineChart.jsx';
import GenerationBarChart from '../components/charts/GenerationBarChart.jsx';
import StatusDonutChart from '../components/charts/StatusDonutChart.jsx';
import LogsTable from '../components/table/LogsTable.jsx';

export default function Dashboard() {
  const authEnabled = (import.meta.env.VITE_AUTH_ENABLED || 'false') === 'true';
  const auth = authEnabled
    ? useAuth0()
    : {
        loginWithRedirect: async () => {},
        logout: async () => {},
        user: { name: 'Demo User' },
        isAuthenticated: true,
        getAccessTokenSilently: async () => '',
        isLoading: false,
      };

  const { loginWithRedirect, logout, user, isAuthenticated, getAccessTokenSilently, isLoading } = auth;

  const [token, setToken] = useState('');
  const [nodes, setNodes] = useState([]);
  const [selectedNode, setSelectedNode] = useState('');
  const [kpis, setKpis] = useState(null);
  const [historyGroupBy, setHistoryGroupBy] = useState('day');
  const [historyData, setHistoryData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [realtimeData, setRealtimeData] = useState([]);
  const [logs, setLogs] = useState([]);
  const [logRange, setLogRange] = useState('today');
  const [logCriticality, setLogCriticality] = useState('');
  const [logSearch, setLogSearch] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  useEffect(() => {
    async function loadToken() {
      if (!isAuthenticated) return;
      if (!authEnabled) {
        setToken('dev-mode');
        delete api.defaults.headers.common.Authorization;
        return;
      }
      const accessToken = await getAccessTokenSilently();
      setToken(accessToken);
      api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
    }

    loadToken();
  }, [isAuthenticated, getAccessTokenSilently, authEnabled]);

  const fetchNodes = useCallback(async () => {
    const { data } = await api.get('/nodes');
    setNodes(data);
    if (!selectedNode && data.length) {
      setSelectedNode(data[0].id);
    }
  }, [selectedNode]);

  const fetchKpis = useCallback(async () => {
    const { data } = await api.get('/dashboard/kpis');
    setKpis(data);
  }, []);

  const fetchStatusDistribution = useCallback(async () => {
    const { data } = await api.get('/dashboard/status-distribution');
    setStatusData(data);
  }, []);

  const fetchHistory = useCallback(async () => {
    const { data } = await api.get(`/dashboard/generation-history?groupBy=${historyGroupBy}`);
    setHistoryData(data.map((item) => ({ ...item, total: Number(item.total) })));
  }, [historyGroupBy]);

  const fetchRealtime = useCallback(async () => {
    if (!selectedNode) return;
    const { data } = await api.get(`/metrics/realtime/${selectedNode}`);
    setRealtimeData(
      data.map((item) => ({
        ...item,
        wattsGenerated: Number(item.wattsGenerated),
        timeLabel: new Date(item.timestamp).toLocaleTimeString(),
      }))
    );
  }, [selectedNode]);

  const fetchLogs = useCallback(async () => {
    const params = new URLSearchParams();
    params.set('dateRange', logRange);
    if (logCriticality) params.set('criticality', logCriticality);
    if (logSearch) params.set('search', logSearch);

    const { data } = await api.get(`/metrics/logs/all?${params.toString()}`);
    setLogs(data);
  }, [logRange, logCriticality, logSearch]);

  useEffect(() => {
    if (!token) return;
    fetchNodes();
    fetchKpis();
    fetchStatusDistribution();
    fetchHistory();
    fetchLogs();
  }, [token, fetchNodes, fetchKpis, fetchStatusDistribution, fetchHistory, fetchLogs]);

  useEffect(() => {
    if (!token || !selectedNode) return;
    fetchRealtime();
  }, [token, selectedNode, fetchRealtime]);

  const handleNewMetric = useCallback(
    (metric) => {
      if (metric.nodeId === selectedNode) {
        setRealtimeData((prev) => {
          const next = [
            ...prev,
            {
              ...metric,
              wattsGenerated: Number(metric.wattsGenerated),
              timeLabel: new Date(metric.timestamp).toLocaleTimeString(),
            },
          ];
          return next.slice(-30);
        });
      }

      setLogs((prev) => [metric, ...prev].slice(0, 200));
      fetchKpis();
      fetchStatusDistribution();
      fetchHistory();
    },
    [selectedNode, fetchKpis, fetchStatusDistribution, fetchHistory]
  );

  const handleCriticalAlert = useCallback((payload) => {
    setAlertMessage(`Alerta crítica en ${payload.nodeName}: ${payload.message}`);
    setTimeout(() => setAlertMessage(''), 6000);
  }, []);

  const { isConnected } = useSocket(token, {
    onNewMetric: handleNewMetric,
    onCriticalAlert: handleCriticalAlert,
  });

  const title = useMemo(() => {
    const node = nodes.find((item) => item.id === selectedNode);
    return node ? `Potencia en tiempo real · ${node.name}` : 'Potencia en tiempo real';
  }, [nodes, selectedNode]);

  if (isLoading) {
    return <div className="center-screen">Cargando autenticación...</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="app-shell">
        <Header user={null} isConnected={false} onLogin={() => loginWithRedirect()} />
        <section className="hero glass-card">
          <div>
            <p className="eyebrow">IoT Solar Monitoring</p>
            <h2>Visualiza energía, alertas y rendimiento sin recargar la pantalla.</h2>
            <p>
              Inicia sesión para ver métricas de nodos solares, gráficas en vivo, estado operativo y logs
              avanzados filtrables.
            </p>
            <button className="btn btn-primary" onClick={() => loginWithRedirect()}>
              Entrar al dashboard
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Header
        user={user}
        isConnected={isConnected}
        onLogin={() => loginWithRedirect()}
        onLogout={() => logout({ logoutParams: { returnTo: window.location.origin } })}
      />

      {alertMessage && <div className="alert-banner">{alertMessage}</div>}

      <div className="kpi-grid">
        <KpiCard label="Watts promedio hoy" value={kpis ? kpis.avgWattsToday.toFixed(2) : '0.00'} accent="cyan" />
        <KpiCard label="Voltaje promedio" value={kpis ? kpis.avgVoltageToday.toFixed(2) : '0.00'} suffix=" V" accent="green" />
        <KpiCard label="Nodos online" value={kpis ? kpis.onlineNodes : 0} accent="yellow" />
        <KpiCard label="Alertas críticas hoy" value={kpis ? kpis.criticalAlertsToday : 0} accent="red" />
      </div>

      <FiltersBar
        nodes={nodes}
        selectedNode={selectedNode}
        onNodeChange={setSelectedNode}
        historyGroupBy={historyGroupBy}
        onHistoryGroupByChange={setHistoryGroupBy}
        logRange={logRange}
        onLogRangeChange={setLogRange}
        logCriticality={logCriticality}
        onLogCriticalityChange={setLogCriticality}
        logSearch={logSearch}
        onLogSearchChange={setLogSearch}
      />

      <div className="grid-two">
        <RealtimeLineChart data={realtimeData} title={title} />
        <StatusDonutChart data={statusData} />
      </div>

      <GenerationBarChart data={historyData} />
      <LogsTable rows={logs} />
    </div>
  );
}
