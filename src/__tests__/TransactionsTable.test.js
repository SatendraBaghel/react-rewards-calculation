import { render, screen } from "@testing-library/react";
import TransactionsTable from "../components/TransactionsTable";

test("renders transactions table rows", () => {
  render(
    <TransactionsTable
      transactions={[
        {
          id: 1,
          customerId: "C001",
          customerName: "Aman",
          product: "Shoes",
          date: "2024-01-10",
          amount: 120
        }
      ]}
    />
  );

  expect(screen.getByText("Aman")).toBeInTheDocument();
  expect(screen.getByText("Shoes")).toBeInTheDocument();
});
