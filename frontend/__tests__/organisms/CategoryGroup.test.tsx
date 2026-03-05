import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CategoryGroup } from "@/components/organisms/CategoryGroup";
import type { Category } from "@/lib/types";

const mockCategory: Category = {
  id: 1,
  name: "Dev Tools",
  position: 0,
  created_at: "2024-01-01T00:00:00",
  links: [
    {
      id: 1,
      name: "GitHub",
      url: "https://github.com",
      category_id: 1,
      position: 0,
      created_at: "2024-01-01T00:00:00",
    },
  ],
};

describe("CategoryGroup", () => {
  const defaultProps = {
    category: mockCategory,
    onDeleteCategory: jest.fn(),
    onAddLink: jest.fn(),
    onDeleteLink: jest.fn(),
    onUpdateLink: jest.fn(),
  };

  test("renders category name and link count", () => {
    render(<CategoryGroup {...defaultProps} />);
    expect(screen.getByText("Dev Tools")).toBeInTheDocument();
    expect(screen.getByText("1 link")).toBeInTheDocument();
  });

  test("renders links", () => {
    render(<CategoryGroup {...defaultProps} />);
    expect(screen.getByText("GitHub")).toBeInTheDocument();
  });

  test("calls onDeleteCategory when remove clicked", async () => {
    const onDeleteCategory = jest.fn();
    render(
      <CategoryGroup {...defaultProps} onDeleteCategory={onDeleteCategory} />
    );
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onDeleteCategory).toHaveBeenCalledWith(1);
  });
});
