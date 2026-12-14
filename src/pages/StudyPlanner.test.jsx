import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider } from "../context/AuthContext";
import StudyPlanner from "./StudyPlanner";

// Helper to render StudyPlanner with a logged-in student session
function renderStudyPlanner() {
  localStorage.setItem(
    "campus_current_user",
    JSON.stringify({
      name: "Asha",
      email: "asha@student.com",
      role: "student",
    })
  );

  return render(
    <AuthProvider>
      <StudyPlanner />
    </AuthProvider>
  );
}

describe("StudyPlanner Page", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders empty state and 0% initial progress", () => {
    renderStudyPlanner();

    expect(screen.getByText("Study Planner")).toBeInTheDocument();
    expect(screen.getByText("0%")).toBeInTheDocument();
    expect(screen.getByText("0 of 0 tasks completed")).toBeInTheDocument();
    expect(screen.getByText(/No study goals added yet/i)).toBeInTheDocument();
  });

  test("shows alert when submitting empty goal fields", () => {
    const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});
    renderStudyPlanner();

    const form = screen.getByRole("button", { name: /add goal/i }).closest("form");
    fireEvent.submit(form);

    expect(alertSpy).toHaveBeenCalledWith("Please fill all fields.");
    alertSpy.mockRestore();
  });

  test("allows adding, completing, and deleting a study goal", async () => {
    const user = userEvent.setup();
    renderStudyPlanner();

    await user.type(
      screen.getByPlaceholderText("Subject (e.g. Java, DBMS)"),
      "React"
    );
    await user.type(
      screen.getByPlaceholderText("Study task (e.g. Practice Loops)"),
      "Learn Hooks"
    );
    await user.type(
      screen.getByPlaceholderText("Duration (e.g. 1 hour, 45 min)"),
      "1 hour"
    );
    await user.click(screen.getByRole("button", { name: /add goal/i }));

    // Task should appear in the list
    expect(screen.getByText("Learn Hooks")).toBeInTheDocument();
    expect(screen.getByText("0 of 1 tasks completed")).toBeInTheDocument();

    // Mark task as completed
    await user.click(screen.getByRole("button", { name: "Complete" }));
    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(screen.getByText("1 of 1 tasks completed")).toBeInTheDocument();

    // Delete the task
    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(screen.queryByText("Learn Hooks")).not.toBeInTheDocument();
    expect(screen.getByText("0%")).toBeInTheDocument();
  });
});
