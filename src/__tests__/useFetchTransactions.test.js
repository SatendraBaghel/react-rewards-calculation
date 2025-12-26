import { renderHook } from "@testing-library/react";
import { useFetchTransactions } from "../hooks/useFetchTransactions";

test("initially sets loading to true", () => {
  const { result } = renderHook(() => useFetchTransactions());
  expect(result.current.loading).toBe(true);
});
