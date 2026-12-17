import { blank, type Equipment, type Values } from './models/equipment';

export function initialValues(item?: Equipment): Values {
  if (!item) return { ...blank };
  return {
    name: item.name,
    quantity: String(item.quantity),
    categoryId: item.categoryId,
    description: item.description,
    available: item.available,
  };
}

export function save(items: Equipment[], values: Values, editId?: string): Equipment[] {
  const normalized = {
    name: values.name.trim(),
    quantity: Number(values.quantity),
    categoryId: values.categoryId,
    description: values.description,
    available: values.available,
  };

  if (editId) {
    return items.map(item => item.id === editId ? { ...item, ...normalized, id: item.id } : item);
  }

  const usedIds = new Set(items.map(item => item.id));
  let nextNumber = 105;
  for (const item of items) {
    const match = /^IT-(\d+)$/.exec(item.id);
    if (match) nextNumber = Math.max(nextNumber, Number(match[1]) + 1);
  }
  let id = `IT-${String(nextNumber).padStart(3, '0')}`;
  while (usedIds.has(id)) {
    nextNumber += 1;
    id = `IT-${String(nextNumber).padStart(3, '0')}`;
  }

  return [{ id, ...normalized }, ...items];
}
