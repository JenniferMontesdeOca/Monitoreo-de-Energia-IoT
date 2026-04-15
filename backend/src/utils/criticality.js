export function resolveCriticality(statusCode, voltage) {
  if (statusCode >= 500) return 'error';
  if (statusCode >= 400 || Number(voltage) < 210) return 'warning';
  return 'info';
}

export function resolveNodeStatus(criticality) {
  if (criticality === 'error') return 'alert';
  if (criticality === 'warning') return 'online';
  return 'online';
}
