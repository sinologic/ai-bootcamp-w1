import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LinkCard } from "@/components/molecules/LinkCard";
import type { Link } from "@/lib/types";

const mockLink: Link = {
  id: 1,
  name: "Google",
  url: "https://google.com",
  category_id: 1,
  position: 0,
  created_at: "2024-01-01T00:00:00",
};

describe("LinkCard", () => {
  test("renders link name", () => {
    render(<LinkCard link={mockLink} onDelete={jest.fn()} onUpdate={jest.fn()} />);
    expect(screen.getByText("Google")).toBeInTheDocument();
  });

  test("calls onDelete when delete clicked", async () => {
    const onDelete = jest.fn();
    render(<LinkCard link={mockLink} onDelete={onDelete} onUpdate={jest.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDelete).toHaveBeenCalledWith(1);
  });

  test("enters edit mode and saves", async () => {
    const onUpdate = jest.fn();
    render(<LinkCard link={mockLink} onDelete={jest.fn()} onUpdate={onUpdate} />);
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    const nameInput = screen.getByLabelText("Link name");
    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, "Updated");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onUpdate).toHaveBeenCalledWith(1, {
      name: "Updated",
      url: "https://google.com",
    });
  });
});
