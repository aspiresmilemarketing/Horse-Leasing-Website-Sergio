import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { useState } from "react";

import { Accordion } from "@/components/ui/Accordion";
import { LevelSelector } from "@/components/ui/LevelSelector";

describe("Accordion", () => {
  const items = [
    { q: "Can I bring my own saddle?", a: "Yes, absolutely you can." },
    { q: "Is insurance included?", a: "Insurance is arranged separately." },
  ];

  it("renders every question", () => {
    render(<Accordion items={items} />);
    expect(
      screen.getByRole("button", { name: /bring my own saddle/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /insurance included/i }),
    ).toBeInTheDocument();
  });

  it("starts collapsed and toggles open on click", () => {
    render(<Accordion items={items} />);
    const trigger = screen.getByRole("button", { name: /bring my own saddle/i });

    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/absolutely you can/i)).toBeInTheDocument();

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("supports multiple panels open at once", () => {
    render(<Accordion items={items} />);
    const first = screen.getByRole("button", { name: /bring my own saddle/i });
    const second = screen.getByRole("button", { name: /insurance included/i });

    fireEvent.click(first);
    fireEvent.click(second);

    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });
});

describe("LevelSelector", () => {
  it("calls onChange with the clicked level and reflects selection", () => {
    const onChange = vi.fn();
    render(<LevelSelector value="<1.0m" onChange={onChange} />);

    const target = screen.getByRole("radio", { name: "1.20m" });
    fireEvent.click(target);

    expect(onChange).toHaveBeenCalledWith("1.20m");
  });

  it("marks the selected level with aria-checked", () => {
    render(<LevelSelector value="1.30m" onChange={() => {}} />);

    expect(screen.getByRole("radio", { name: "1.30m" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("radio", { name: "1.10m" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("updates aria-checked when used as a controlled component", () => {
    function Harness() {
      const [v, setV] = useState<string>("");
      return <LevelSelector value={v} onChange={setV} />;
    }
    render(<Harness />);

    const option = screen.getByRole("radio", { name: "1.40m+" });
    expect(option).toHaveAttribute("aria-checked", "false");

    fireEvent.click(option);
    expect(option).toHaveAttribute("aria-checked", "true");
  });
});
