import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "../../App";

beforeEach(() => {
  localStorage.clear();
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => [
      { id: 1, username: "testuser1", password: "test-only-1", name: "Test User One" },
    ],
  });
});

function openPage(path: string) {
  window.history.pushState({}, "", path);
  render(<App />);
}

function logIn(username: string, password: string) {
  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: username } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: password } });
  fireEvent.click(screen.getByRole("button", { name: "Log In" }));
}

test("shows an error when the boxes are empty", () => {
  openPage("/login");
  logIn("", "");
  expect(screen.getByRole("alert")).toHaveTextContent("Please fill in both boxes.");
});

test("shows an error for a wrong password", async () => {
  openPage("/login");
  logIn("testuser1", "wrong");
  expect(await screen.findByRole("alert")).toHaveTextContent("Wrong username or password.");
});

test("logs in and saves the user without the password", async () => {
  openPage("/login");
  logIn("testuser1", "test-only-1");
  expect(await screen.findByText("Welcome, Test User One!")).toBeInTheDocument();
  expect(localStorage.getItem("user")).not.toContain("test-only-1");
});

test("sends a logged-out visitor from Cart to Login", () => {
  openPage("/cart");
  expect(screen.getByRole("heading", { name: "Login" })).toBeInTheDocument();
});
