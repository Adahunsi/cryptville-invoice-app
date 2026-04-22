/**
 * Calculate total amount from invoice items
 */
export const calculateTotal = (items = []) => {
  return items.reduce((total, item) => {
    const quantity = parseFloat(item.quantity) || 0;
    const price = parseFloat(item.price) || 0;
    return total + (quantity * price);
  }, 0);
};

/**
 * Format amount as currency
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount || 0);
};
