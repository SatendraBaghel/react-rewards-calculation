import { render, screen } from "@testing-library/react";
import Rewards from "../components/Rewards";

test("shows loader while data is loading", () => {
    render(<Rewards />);
  
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
