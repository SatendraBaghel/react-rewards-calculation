/**
 * Calculate reward points (decimal-safe)
 */
export const calculateRewardPoints = (amount = 0) => {
  if (!Number.isFinite(amount) || amount <= 50) {
    return 0;
  }

  const value = Math.floor(amount);

  if (value <= 100) {
    return value - 50;
  }

  return 50 + (value - 100) * 2;
};
  
  /**
   * Monthly rewards (grouped by customer + month + year)
   */
  export const getMonthlyRewards = (transactions = []) =>
    Object.values(
      transactions.reduce((acc, tx) => {
        const date = new Date(tx.date);
        const key = `${tx.customerId}-${date.getMonth()}-${date.getFullYear()}`;
  
        if (!acc[key]) {
          acc[key] = {
            customerId: tx.customerId,
            customerName: tx.customerName,
            month: date.toLocaleString("en-US", { month: "short" }),
            year: date.getFullYear(),
            points: 0
          };
        }
  
        acc[key].points += calculateRewardPoints(tx.amount);
        return acc;
      }, {})
    );
  
  /**
   * Total rewards per customer
   */
  export const getTotalRewards = (transactions = []) => {
    return transactions.reduce((acc, tx) => {
      const points = calculateRewardPoints(tx.amount);
  
      const existing = acc.find(
        (item) => item.customerId === tx.customerId
      );
  
      if (existing) {
        existing.points += points;
      } else {
        acc.push({
          customerId: tx.customerId,      // ✅ MUST be included
          customerName: tx.customerName,
          points
        });
      }
  
      return acc;
    }, []);
  };
  
  