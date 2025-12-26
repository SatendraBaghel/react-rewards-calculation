// import {
//   calculateRewardPoints,
//   getMonthlyRewards,
//   getTotalRewards
// } from "./rewardUtils";

import { calculateRewardPoints, getMonthlyRewards,getTotalRewards } from "../utils/rewardUtils";

describe("calculateRewardPoints", () => {
  test("returns 0 for amount <= 50", () => {
    expect(calculateRewardPoints(50)).toBe(0);
    expect(calculateRewardPoints(30)).toBe(0);
  });

  test("returns correct points between 50 and 100", () => {
    expect(calculateRewardPoints(80)).toBe(30);
  });

  test("returns correct points above 100", () => {
    expect(calculateRewardPoints(120)).toBe(90);
  });

  test("handles decimals correctly", () => {
    expect(calculateRewardPoints(100.2)).toBe(50);
    expect(calculateRewardPoints(100.9)).toBe(50);
  });

  test("handles invalid values safely", () => {
    expect(calculateRewardPoints(-10)).toBe(0);
    expect(calculateRewardPoints(NaN)).toBe(0);
  });
});

describe("getMonthlyRewards", () => {
  test("aggregates rewards by month and year", () => {
    const data = [
      {
        customerId: "C001",
        customerName: "Aman",
        amount: 120,
        date: "2023-12-15"
      },
      {
        customerId: "C001",
        customerName: "Aman",
        amount: 80,
        date: "2024-01-10"
      }
    ];

    const result = getMonthlyRewards(data);
    expect(result.length).toBe(2);
  });
});

describe("getTotalRewards", () => {
  test("aggregates total rewards per customer", () => {
    const data = [
      { customerId: "C001", customerName: "Aman", amount: 120 },
      { customerId: "C001", customerName: "Aman", amount: 80 }
    ];

    const result = getTotalRewards(data);
    expect(result[0].points).toBe(120);
  });
});
