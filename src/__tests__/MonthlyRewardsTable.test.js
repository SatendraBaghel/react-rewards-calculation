import { render, screen } from "@testing-library/react";
import MonthlyRewardsTable from "../components/MonthlyRewardsTable";

test("renders monthly rewards table with data", () => {
  render(
    <MonthlyRewardsTable
      data={[
        {
          customerId: "C001",
          customerName: "Aman",
          monthYear: "January 2024",
          points: 90
        }
      ]}
    />
  );

  expect(screen.getByText("Aman")).toBeInTheDocument();
  expect(screen.getByText("90")).toBeInTheDocument();
});
