
export async function createMockOrder(order) {
  if (!order || !Array.isArray(order.items) || order.items.length === 0) {
    throw new Error('An order must contain at least one item.');
  }

  return {
    reference: `MB-${Date.now().toString(36).toLocaleUpperCase('en-NG')}`,
    customerName: order.customer.fullName,
    status: 'preview-only',
    previewOnly: true,
  };
}
