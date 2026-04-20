export const calculateTotalSpent = (expenses, exchangeRates) => {
  if (!expenses || expenses.length === 0) return 0;
  return expenses.reduce((total, exp) => {
    const rate = exchangeRates[exp.currency] || 1;
    return total + (parseFloat(exp.amount) / rate);
  }, 0);
};

export const hasCollision = (itemA, itemB) => {
  if (!itemA.date || !itemB.date || !itemA.time || !itemB.time) return false;
  if (itemA.date !== itemB.date) return false;
  
  // Basic string comparison logic for 'HH:MM'
  return itemA.time === itemB.time;
};
