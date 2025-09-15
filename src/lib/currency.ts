import currency from 'currency.js';

export function formatBRL(value: number) {
  const prefix = value > 0 ? '+' : '-';
  return 'R$ ' + prefix + currency(Math.abs(value), { symbol: '', separator: '.', decimal: ',' }).format();
}
