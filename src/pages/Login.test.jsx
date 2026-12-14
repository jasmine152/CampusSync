import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import Login from "./Login";

// Helper to render Login with Router and AuthProvider
function renderLogin() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<h1>Student Dashboard</h1>} />
          <Route path="/admin/dashboard" element={<h1>Admin Dashboard</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("Login Page", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders login heading, inputs, and login button", () => {
    renderLogin();

    expect(screen.getByText(/Welcome Back/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Enter your registered email")
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Enter your password")
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  test("shows validation error when submitted with empty fields", () => {
    renderLogin();

    const form = screen.getByRole("button", { name: /login/i }).closest("form");
    fireEvent.submit(form);

    expect(
      screen.getByText("Please enter both email and password.")
    ).toBeInTheDocument();
  });

  test("shows error message for unregistered email", async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(
      screen.getByPlaceholderText("Enter your registered email"),
      "unknown@student.com"
    );
    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "secret123"
    );
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(
      screen.getByText(
        "No account found with this email. Please sign up first."
      )
    ).toBeInTheDocument();
  });

  test("logs in a registered student and navigates to dashboard", async () => {
    const user = userEvent.setup();

    localStorage.setItem(
      "campus_users",
      JSON.stringify([
        {
          name: "Asha",
          email: "asha@student.com",
          password: "password123",
        },
      ])
    );

    renderLogin();

    await user.type(
      screen.getByPlaceholderText("Enter your registered email"),
      "asha@student.com"
    );
    await user.type(
      screen.getByPlaceholderText("Enter your password"),
      "password123"
    );
    await user.click(screen.getByRole("button", { name: /login/i }));

    expect(screen.getByText("Student Dashboard")).toBeInTheDocument();
  });
});
