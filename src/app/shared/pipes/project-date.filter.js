const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const projectDateFilter = [function () {
  return function (raw) {
    if (raw == null) return '—';
    const d = typeof raw === 'string' ? new Date(raw.replace(' ', 'T')) : raw;
    if (isNaN(d.getTime())) return '—';
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  };
}];
