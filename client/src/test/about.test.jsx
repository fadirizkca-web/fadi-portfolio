
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import About from "../about";

describe("About Page", () => {
  it("displays the main page heading", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "About Fadi Rizk" })
    ).toBeInTheDocument();
  });

  it("displays the profile image with alternative text", () => {
    render(<About />);

    expect(
      screen.getByRole("img", { name: "Portrait of Fadi Rizk" })
    ).toBeInTheDocument();
  });

  it("displays the technical skills", () => {
    render(<About />);

    expect(screen.getByText("Java", { selector: "span" })).toBeInTheDocument();
    expect(screen.getByText("JavaScript", { selector: "span" })).toBeInTheDocument();
    expect(screen.getByText("Python", { selector: "span" })).toBeInTheDocument();
    expect(screen.getByText("WordPress", { selector: "span" })).toBeInTheDocument();
  });

  it("displays the professional experience section", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "My Background" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Technical Engineering Support" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Web Developer" })
    ).toBeInTheDocument();
  });

  it("provides a link to the resume", () => {
    render(<About />);

    const resumeLink = screen.getByRole("link", {
      name: "View My Resume",
    });

    expect(resumeLink).toBeInTheDocument();
    expect(resumeLink).toHaveAttribute("href", "/resume.pdf");
    expect(resumeLink).toHaveAttribute("target", "_blank");
  });
});
