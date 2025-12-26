import { render, screen } from "@testing-library/react";
import TotalRewardsTable from "../components/TotalRewardsTable";

test("renders total rewards table", () => {
  render(
    <TotalRewardsTable
      data={[
        {
          customerId: "C001",
          customerName: "Aman",
          points: 200
        }
      ]}
    />
  );

  expect(screen.getByText("Aman")).toBeInTheDocument();
  expect(screen.getByText("200")).toBeInTheDocument();
});
