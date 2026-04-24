export const gbpFilter = [function () {
  return function (n, mode) {
    if (n == null || isNaN(n)) return '—';
    if (mode === 'full') return '£' + Number(n).toLocaleString('en-GB');
    if (n >= 1e9) return '£' + (n / 1e9).toFixed(2) + 'B';
    if (n >= 1e6) return '£' + (n / 1e6).toFixed(1) + 'M';
    if (n >= 1e3) return '£' + (n / 1e3).toFixed(0) + 'K';
    return '£' + n;
  };
}];
