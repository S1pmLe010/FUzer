// Local MVP order preview service (prepared for future POST /api/orders endpoint).
// Does not process live payments.

export function buildLocalOrderDraft({ items, shippingAddress, customer, notes = '' }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal >= 1000 || subtotal === 0 ? 0 : 35;
  const estimatedTax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = Math.round((subtotal + shippingFee + estimatedTax) * 100) / 100;

  return {
    id: `FZR-MVP-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'Saved Locally (MVP Preview — Payment Not Processed)',
    customer,
    shippingAddress,
    notes,
    items: items.map((item) => ({
      id: item.id,
      name: item.name,
      sku: item.sku,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    })),
    totals: {
      subtotal,
      shippingFee,
      estimatedTax,
      total,
    },
  };
}
