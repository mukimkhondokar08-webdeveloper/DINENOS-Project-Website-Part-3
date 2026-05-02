export function calculateSubtotal(cart) {
  if (!Array.isArray(cart)) return 0;
  return cart.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 1;
    return sum + price * qty;
  }, 0);
}

export function calculateTotal(cart, { shipping = 0, taxRate = 0 } = {}) {
  const subtotal = calculateSubtotal(cart);
  const tax = subtotal * (taxRate || 0);
  return subtotal + tax + (shipping || 0);
}

export function formatPrice(value) {
  return Number(value || 0).toFixed(2);
}
