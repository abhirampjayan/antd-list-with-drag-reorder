import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders drag and reorder list heading", () => {
  render(<App />);
  const heading = screen.getByText(/drag & reorder list/i);
  expect(heading).toBeInTheDocument();
});

test("renders list items", () => {
  render(<App />);
  expect(screen.getByText("React")).toBeInTheDocument();
  expect(screen.getByText("Angular")).toBeInTheDocument();
  expect(screen.getByText("Vue")).toBeInTheDocument();
});

test("renders save order button", () => {
  render(<App />);
  expect(screen.getByText("Save Order")).toBeInTheDocument();
});
