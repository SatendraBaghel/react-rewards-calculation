import { useMemo, useState } from "react";
import { useFetchTransactions } from "../hooks/useFetchTransactions";
import {
  getMonthlyRewards,
  getTotalRewards
} from "../utils/rewardUtils";

import MonthlyRewardsTable from "./MonthlyRewardsTable";
import TotalRewardsTable from "./TotalRewardsTable";
import TransactionsTable from "./TransactionsTable";
import Loader from "./Loader";

const Rewards = () => {
  const { data, loading, error } = useFetchTransactions();

  const [search, setSearch] = useState("");

  /**
   * Search filter (KEEP this)
   * Filter only by customer name
   */
  const filteredData = useMemo(() => {
    if (!Array.isArray(data)) return [];

    return data.filter((tx) =>
      tx.customerName
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [data, search]);

  /**
   * Sort by date ONCE (pure, derived)
   */
  const sortedByDate = useMemo(() => {
    return [...filteredData].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
  }, [filteredData]);

  /**
   * Aggregations
   */
  const monthlyRewards = useMemo(
    () => getMonthlyRewards(sortedByDate),
    [sortedByDate]
  );

  const totalRewards = useMemo(
    () => getTotalRewards(sortedByDate),
    [sortedByDate]
  );

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  return (
    <>
      <h2>Rewards Dashboard</h2>

      {/*  Search input */}
      <input
        type="text"
        placeholder="Search by customer name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", padding: "6px" }}
      />

      <MonthlyRewardsTable data={monthlyRewards} />
      <TotalRewardsTable data={totalRewards} />
      <TransactionsTable transactions={sortedByDate} />
    </>
  );
};

export default Rewards;
