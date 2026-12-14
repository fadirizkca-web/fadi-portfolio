
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
} from "vitest";

import {
  render,
  screen,
} from "@testing-library/react";

import Project from "../project";
import apiRequest from "../api";

vi.mock("../api", () => ({
  default: vi.fn(),
}));

describe("Projects Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("displays the page heading", () => {
    // Keep the API request pending to prevent unrelated state updates.
    apiRequest.mockReturnValue(new Promise(() => {}));

    render(<Project />);

    expect(
      screen.getByRole("heading", {
        name: "My Projects",
      })
    ).toBeInTheDocument();
  });

  it("displays the loading message while projects are loading", () => {
    apiRequest.mockReturnValue(new Promise(() => {}));

    render(<Project />);

    expect(
      screen.getByText("Loading projects...")
    ).toBeInTheDocument();
  });

  it("displays projects returned by the API", async () => {
    apiRequest.mockResolvedValue([
      {
        _id: "project-1",
        title: "Portfolio Website",
        description: "A personal portfolio built with React.",
        role: "Frontend Developer",
        period: "2026",
        outcome: "Successfully completed.",
        imageKey: "web",
      },
    ]);

    render(<Project />);

    expect(
      await screen.findByRole("heading", {
        name: "Portfolio Website",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText("A personal portfolio built with React.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Frontend Developer")
    ).toBeInTheDocument();

    expect(
      screen.getByText("2026")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Successfully completed.")
    ).toBeInTheDocument();
  });

  it("displays a message when no projects are available", async () => {
    apiRequest.mockResolvedValue([]);

    render(<Project />);

    expect(
      await screen.findByText(
        "No projects are currently available."
      )
    ).toBeInTheDocument();
  });

  it("displays an error when the API request fails", async () => {
    apiRequest.mockRejectedValue(
      new Error("Server connection failed")
    );

    render(<Project />);

    expect(
      await screen.findByRole("alert")
    ).toHaveTextContent(
      "Unable to load projects: Server connection failed"
    );
  });

  it("displays an error when the API returns an invalid response", async () => {
    apiRequest.mockResolvedValue({
      projects: [],
    });

    render(<Project />);

    expect(
      await screen.findByRole("alert")
    ).toHaveTextContent(
      "The server returned an invalid projects response."
    );
  });
});
