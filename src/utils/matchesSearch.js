export default function matchesSearch(query, ...values) {
  if (!query.trim()) return true;
  const term = query.toLowerCase();
  return values.some((value) => (value || '').toLowerCase().includes(term));
}
