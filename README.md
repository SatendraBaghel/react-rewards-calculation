# React Rewards

### ● Project Overview

Small React application designed to calculate **customer reward points** on a monthly basis and as overall totals.

This project implements a **Customer Rewards Program** using **React JS**, where customers earn reward points based on their purchase transactions.

The application calculates and displays:

- Monthly rewards per customer  
- Total rewards per customer  
- Reward points per transaction  

The solution follows **clean architecture**, **pure functions**, and **React best practices**, ensuring scalability and correctness across different datasets.

### ● Business Rules

Reward points are calculated using the following rules:

- **0 points** for the first **$50** spent  
- **1 point per dollar** for the amount spent between **$50 and $100**  
- **2 points per dollar** for the amount spent **above $100**

---

### ● Example Calculation

A purchase of **$120** earns:

(50 × 1) + (20 × 2) = **90 points**

---

### ● Decimal & Edge Case Handling

- **$100.2 → 50 points**
- **$100.4 → 50 points**
- **Invalid, NaN, or negative values → 0 points**

All reward calculations are **safe, deterministic, and consistent**.



● Review Checklist Compliance

✔ React JS only
✔ No Redux
✔ Pure functions
✔ Handles multi-year data
✔ Month + Year aggregation
✔ Sorting during render
✔ Pagination implemented
✔ Search implemented correctly
✔ PropTypes used
✔ ESLint enabled
✔ Logger separated
✔ Decimal-safe calculations
✔ No console logs
✔ Async API simulation
✔ Reusable hooks
✔ Clean directory structure
✔ Test coverage included
✔ Error & loading states
✔ README with screenshots




### ● Functions & Components (Summary)

- **calculateRewardPoints**  
  Calculates reward points per transaction, safely handling decimals, negative, and invalid values.

- **getMonthlyRewards**  
  Aggregates reward points by customer, month, and year.

- **getTotalRewards**  
  Calculates total reward points per customer.

- **useFetchTransactions**  
  Fetches transaction data asynchronously with loading and error states.

- **Rewards**  
  Main container component responsible for data fetching and rendering tables.

- **TransactionsTable**  
  Displays transactions with search, sorting, and pagination.

- **MonthlyRewardsTable**  
  Displays monthly aggregated rewards with sorting and pagination.

- **TotalRewardsTable**  
  Displays total rewards per customer.

- **usePagination**  
  Reusable hook providing pure pagination logic.

- **useTableSort**  
  Reusable hook providing pure sorting logic.




## 📸 Screenshots

### Monthly Rewards Table
![Monthly Rewards](./screenshots/userMonthlyRewards.png)

### Total Rewards Table
![Total Rewards](./screenshots/totalRewards.png)

### Transactions Table
![Transactions](./screenshots/allTransactions.png)

### Wrong Path
![Error](./screenshots/error.png)

