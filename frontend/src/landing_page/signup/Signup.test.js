import React from "react";
import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import Signup from "./Signup";

const originalFetch = global.fetch;

describe("Signup", () => {
  afterEach(() => {
    if (originalFetch) {
      global.fetch = originalFetch;
    } else {
      delete global.fetch;
    }
  });

  test("submits registration details and displays success", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({ message: "Account created successfully" }),
    });

    render(<Signup />);
    fireEvent.change(screen.getByLabelText("Full Name"), { target: { value: "Sample User" } });
    fireEvent.change(screen.getByLabelText("Email Address"), { target: { value: "sample@example.com" } });
    fireEvent.change(screen.getByLabelText("Mobile Number"), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "password123" } });
    fireEvent.submit(screen.getByRole("button", { name: /Create Account/ }).closest("form"));

    expect(await screen.findByRole("status")).toHaveTextContent("Account created successfully");
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:3002/signup",
      expect.objectContaining({
        method: "POST",
        credentials: "include",
        body: JSON.stringify({
          fullName: "Sample User",
          email: "sample@example.com",
          mobile: "9876543210",
          password: "password123",
        }),
      })
    );
  });

  test("displays API errors", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: jest.fn().mockResolvedValue({ error: "An account with this email already exists" }),
    });

    render(<Signup />);
    fireEvent.submit(screen.getByRole("button", { name: /Create Account/ }).closest("form"));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "An account with this email already exists"
    );
  });
});
