export default function FiltersBar({
  nodes,
  selectedNode,
  onNodeChange,
  historyGroupBy,
  onHistoryGroupByChange,
  logRange,
  onLogRangeChange,
  logCriticality,
  onLogCriticalityChange,
  logSearch,
  onLogSearchChange,
}) {
  return (
    <section className="filters glass-card">
      <div className="filter-group">
        <label>Nodo</label>
        <select value={selectedNode} onChange={(e) => onNodeChange(e.target.value)}>
          {nodes.map((node) => (
            <option key={node.id} value={node.id}>
              {node.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Agrupación histórica</label>
        <select value={historyGroupBy} onChange={(e) => onHistoryGroupByChange(e.target.value)}>
          <option value="day">Por día</option>
          <option value="month">Por mes</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Rango logs</label>
        <select value={logRange} onChange={(e) => onLogRangeChange(e.target.value)}>
          <option value="today">Hoy</option>
          <option value="yesterday">Ayer</option>
          <option value="lastMonth">Último mes</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Criticidad</label>
        <select value={logCriticality} onChange={(e) => onLogCriticalityChange(e.target.value)}>
          <option value="">Todas</option>
          <option value="info">Info</option>
          <option value="warning">Warning</option>
          <option value="error">Error</option>
        </select>
      </div>

      <div className="filter-group search-grow">
        <label>Buscar</label>
        <input
          type="text"
          placeholder="ID de nodo, ubicación o mensaje"
          value={logSearch}
          onChange={(e) => onLogSearchChange(e.target.value)}
        />
      </div>
    </section>
  );
}
