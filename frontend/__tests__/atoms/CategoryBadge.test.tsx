import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { CategoryBadge } from "@/components/atoms/CategoryBadge";

describe("CategoryBadge", () => {
  test("renders category name", () => {
    render(<CategoryBadge name="Dev Tools" />);
    expect(screen.getByText("Dev Tools")).toBeInTheDocument();
  });
});
