import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche la marque ModulePost", () => {
  render(<App />);
  expect(screen.getAllByText(/ModulePost/i).length).toBeGreaterThan(0);
});
