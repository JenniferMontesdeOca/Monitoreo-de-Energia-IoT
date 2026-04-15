export function getDateRange(range = 'today') {
  const now = new Date();
  const start = new Date(now);
  const end = new Date(now);

  if (range === 'today') {
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
  } else if (range === 'yesterday') {
    start.setDate(start.getDate() - 1);
    start.setHours(0, 0, 0, 0);
    end.setDate(end.getDate() - 1);
    end.setHours(23, 59, 59, 999);
  } else if (range === 'lastMonth') {
    start.setMonth(start.getMonth() - 1);
  } else {
    start.setHours(0, 0, 0, 0);
  }

  return { start, end };
}
