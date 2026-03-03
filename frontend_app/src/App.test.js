import { render, screen } from "@testing-library/react";
import App from "./App";

test('renders loading screen title "Demo On Demand"', () => {
  render(<App />);
  const title = screen.getByRole("heading", { name: /demo on demand/i });
  expect(title).toBeInTheDocument();
});
