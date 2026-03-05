import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CategoryForm } from "@/components/molecules/CategoryForm";

describe("CategoryForm", () => {
  test("submits category name", async () => {
    const onSubmit = jest.fn();
    render(<CategoryForm onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText("Category name"), "Dev Tools");
    await userEvent.click(screen.getByRole("button", { name: "Add Category" }));
    expect(onSubmit).toHaveBeenCalledWith("Dev Tools");
  });

  test("clears input after submit", async () => {
    render(<CategoryForm onSubmit={jest.fn()} />);
    const input = screen.getByLabelText("Category name");
    await userEvent.type(input, "Test");
    await userEvent.click(screen.getByRole("button", { name: "Add Category" }));
    expect(input).toHaveValue("");
  });
});
