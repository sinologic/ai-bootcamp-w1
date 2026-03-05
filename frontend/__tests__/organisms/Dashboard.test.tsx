import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import { Dashboard } from "@/components/organisms/Dashboard";
import * as api from "@/lib/api";

jest.mock("@/lib/api");

const mockApi = api as jest.Mocked<typeof api>;

describe("Dashboard", () => {
  test("shows loading state", () => {
    mockApi.getCategories.mockReturnValue(new Promise(() => {}));
    render(<Dashboard />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  test("shows empty state", async () => {
    mockApi.getCategories.mockResolvedValue([]);
    render(<Dashboard />);
    await waitFor(() => {
      expect(
        screen.getByText("No categories yet. Add one above to get started.")
      ).toBeInTheDocument();
    });
  });

  test("renders categories", async () => {
    mockApi.getCategories.mockResolvedValue([
      {
        id: 1,
        name: "Dev",
        position: 0,
        created_at: "2024-01-01",
        links: [],
      },
    ]);
    render(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText("Dev")).toBeInTheDocument();
    });
  });

  test("shows error state", async () => {
    mockApi.getCategories.mockRejectedValue(new Error("Network error"));
    render(<Dashboard />);
    await waitFor(() => {
      expect(screen.getByText("Network error")).toBeInTheDocument();
    });
  });
});
