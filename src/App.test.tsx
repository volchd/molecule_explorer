import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("Molecule Explorer app", () => {
  it("starts on Oxygen with facts and an animated scene host", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Oxygen" })).toBeInTheDocument();
    expect(screen.getByText("You breathe Oxygen every minute.")).toBeInTheDocument();
    expect(screen.getByLabelText("Animated Oxygen atom")).toBeInTheDocument();
    expect(screen.getByLabelText("Atom model legend")).toBeInTheDocument();
    expect(screen.getByLabelText("Element type color key")).toBeInTheDocument();
    expect(screen.getByText("Reactive nonmetal")).toBeInTheDocument();
    expect(screen.getByText("Proton")).toBeInTheDocument();
    expect(screen.getByText("Electron")).toBeInTheDocument();
    expect(screen.getByTestId("scene-stub")).toBeInTheDocument();
  });

  it("switches between simple and orbital display modes", () => {
    render(<App />);

    const simple = screen.getByRole("button", { name: /simple/i });
    const orbital = screen.getByRole("button", { name: /orbital/i });

    expect(simple).toHaveClass("active");
    fireEvent.click(orbital);
    expect(orbital).toHaveClass("active");
  });

  it("keeps every periodic element selectable with safe atom counts", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /select helium/i }));
    expect(screen.getByRole("heading", { name: "Helium" })).toBeInTheDocument();
    expect(screen.getByLabelText("Animated Helium atom")).toBeInTheDocument();
    expect(screen.getByLabelText("Helium atom counts")).toHaveTextContent("2 protons");
    expect(screen.getByLabelText("Helium atom counts")).toHaveTextContent("2 neutrons");
    expect(screen.getByLabelText("Helium atom counts")).toHaveTextContent("2 electrons");

    fireEvent.click(screen.getByRole("button", { name: /select carbon/i }));
    expect(screen.getByRole("heading", { name: "Carbon" })).toBeInTheDocument();
    expect(screen.getByLabelText("Animated Carbon atom")).toBeInTheDocument();
    expect(screen.getByLabelText("Carbon atom counts")).toHaveTextContent("6 protons");
    expect(screen.getByLabelText("Carbon atom counts")).toHaveTextContent("6 neutrons");
    expect(screen.getByLabelText("Carbon atom counts")).toHaveTextContent("6 electrons");
    fireEvent.click(screen.getByRole("button", { name: /select oxygen/i }));
    expect(screen.getByRole("heading", { name: "Oxygen" })).toBeInTheDocument();
  });

  it("exposes the water reaction control for Oxygen", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /animate/i }));
    expect(screen.getByText("2H2 + O2 -> 2H2O")).toBeInTheDocument();
  });
});
