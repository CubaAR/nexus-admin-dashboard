import { useState } from 'react';
export function useProductDialogs() {
  const [deleteTarget, setDeleteTarget] = useState(null);
  return { deleteTarget, openDelete: setDeleteTarget, closeDelete: () => setDeleteTarget(null) };
}
