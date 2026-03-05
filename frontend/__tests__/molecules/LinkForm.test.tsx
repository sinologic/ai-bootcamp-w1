import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LinkForm } from "@/components/molecules/LinkForm";

describe("LinkForm", () => {
  test("submits name and url", async () => {
    const onSubmit = jest.fn();
    render(<LinkForm categoryId={1} onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText("Link name"), "GitHub");
    await userEvent.type(screen.getByLabelText("URL"), "https://github.com");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(onSubmit).toHaveBeenCalledWith({
      name: "GitHub",
      url: "https://github.com",
      category_id: 1,
    });
  });

  test("does not submit empty form", async () => {
    const onSubmit = jest.fn();
    render(<LinkForm categoryId={1} onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
