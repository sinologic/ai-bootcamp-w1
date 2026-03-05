import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DeleteButton } from "@/components/atoms/DeleteButton";

describe("DeleteButton", () => {
  test("renders with default label", () => {
    render(<DeleteButton onClick={() => {}} />);
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });

  test("calls onClick when clicked", async () => {
    const onClick = jest.fn();
    render(<DeleteButton onClick={onClick} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
