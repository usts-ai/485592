import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre LinkSphere", () => {
  render(<App />);
  const titleElement = screen.getAllByText(/LinkSphere/i);
  expect(titleElement.length).toBeGreaterThan(0);
});
