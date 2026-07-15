import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SettingsPage from "./page";

describe("SettingsPage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("blocks empty submit and shows inline errors", async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(screen.getByText("Display name is required")).toBeInTheDocument();
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(localStorage.getItem("workflow-drill-settings")).toBeNull();
  });

  it("blocks malformed email and shows inline error", async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.type(screen.getByLabelText(/^Display name$/i), "Test User");
    await user.type(screen.getByRole("textbox", { name: /^Email$/i }), "not-an-email");
    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();
    expect(localStorage.getItem("workflow-drill-settings")).toBeNull();
  });

  it("saves valid settings to localStorage", async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.type(screen.getByLabelText(/^Display name$/i), "Test User");
    await user.type(screen.getByRole("textbox", { name: /^Email$/i }), "test@example.com");
    await user.selectOptions(screen.getByLabelText(/^Theme preference$/i), "Dark");
    await user.click(screen.getByLabelText(/^Email notifications$/i));
    await user.selectOptions(screen.getByLabelText(/^Default session duration$/i), "45");
    await user.click(screen.getByRole("button", { name: /save settings/i }));

    await waitFor(() => {
      expect(localStorage.getItem("workflow-drill-settings")).toContain("Test User");
      expect(localStorage.getItem("workflow-drill-settings")).toContain("test@example.com");
    });
  });
});
