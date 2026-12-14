import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  window.matchMedia = jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
  }));
});

test("renders hero with current role and location without personal email or phone", () => {
  render(<App />);
  expect(
    screen.getByText(/building end-to-end systems across web, mobile, and ai/i)
  ).toBeInTheDocument();
  expect(screen.getAllByText(/Software Engineer/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/BTG Pactual/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/São Paulo, Brazil/i).length).toBeGreaterThan(0);
  expect(screen.queryByText(/luanlcampos15@gmail\.com/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/9330/)).not.toBeInTheDocument();
});

test("renders BTG AI engineering highlights including SDD, Generative UI, and MCP", () => {
  render(<App />);
  expect(
    screen.getAllByText(/Spec-Driven Development \(SDD\)/i).length
  ).toBeGreaterThan(0);
  expect(
    screen.getByText(/Generative UI solution mapped to internal design system components/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/multiple MCP servers/i)).toBeInTheDocument();
});

test("defaults theme to system preference and toggles dark mode", () => {
  window.matchMedia = jest.fn().mockImplementation((query) => ({
    matches: query === "(prefers-color-scheme: dark)",
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
  }));

  render(<App />);
  expect(document.documentElement.classList.contains("dark")).toBe(true);

  const toggleButtons = screen.getAllByRole("button", {
    name: /switch to light mode/i,
  });
  fireEvent.click(toggleButtons[0]);
  expect(document.documentElement.classList.contains("dark")).toBe(false);
  expect(localStorage.getItem("theme")).toBe("light");
});

test("filters work experience by role focus", () => {
  render(<App />);
  const mobileFilter = screen.getByRole("button", { name: /^Mobile$/i });
  fireEvent.click(mobileFilter);

  expect(screen.getByText("Amaggi")).toBeInTheDocument();
  expect(screen.queryByText("J2A Consultancy")).not.toBeInTheDocument();

  const allFilter = screen.getByRole("button", { name: /All Roles/i });
  fireEvent.click(allFilter);
  expect(screen.getByText("J2A Consultancy")).toBeInTheDocument();
});

test("opens and closes project details modal", () => {
  render(<App />);
  const detailsButtons = screen.getAllByRole("button", { name: /^Details$/i });
  fireEvent.click(detailsButtons[0]);

  const dialog = screen.getByRole("dialog");
  expect(dialog).toBeInTheDocument();

  const closeButton = screen.getByRole("button", { name: /^Close$/i });
  fireEvent.click(closeButton);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("renders education and updated skills", () => {
  render(<App />);
  expect(screen.getByText("Seneca College")).toBeInTheDocument();
  expect(screen.getAllByText(/4\.0 \/ 4\.0/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/React Native/i).length).toBeGreaterThan(0);
});
