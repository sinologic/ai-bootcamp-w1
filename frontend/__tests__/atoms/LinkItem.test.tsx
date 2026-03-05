import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { LinkItem } from "@/components/atoms/LinkItem";

describe("LinkItem", () => {
  test("renders link with name and url", () => {
    render(<LinkItem name="Google" url="https://google.com" />);
    const link = screen.getByRole("link", { name: "Google" });
    expect(link).toHaveAttribute("href", "https://google.com");
    expect(link).toHaveAttribute("target", "_blank");
  });
});
