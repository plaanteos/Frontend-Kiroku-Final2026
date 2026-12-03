import React from 'react';

const statuses = ['Finalizado', 'En emisión', 'Por estrenar'];

export default function EmissionOptions() {
  return statuses.map((status) => <option key={status} value={status}>{status}</option>);
}
