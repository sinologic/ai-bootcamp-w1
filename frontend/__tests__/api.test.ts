import {
  getCategories,
  createCategory,
  deleteCategory,
  getLinks,
  createLink,
  updateLink,
  deleteLink,
} from "@/lib/api";

const mockFetch = jest.fn();
global.fetch = mockFetch;

beforeEach(() => {
  mockFetch.mockReset();
});

function mockOk(data: unknown, status = 200) {
  mockFetch.mockResolvedValueOnce({
    ok: true,
    status,
    json: async () => data,
  });
}

function mockError(error: string, status = 400) {
  mockFetch.mockResolvedValueOnce({
    ok: false,
    status,
    json: async () => ({ error }),
  });
}

describe("API client", () => {
  test("getCategories fetches /api/categories", async () => {
    mockOk([{ id: 1, name: "Dev", links: [] }]);
    const cats = await getCategories();
    expect(cats).toHaveLength(1);
    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:5000/api/categories",
      expect.objectContaining({ headers: { "Content-Type": "application/json" } })
    );
  });

  test("createCategory sends POST", async () => {
    mockOk({ id: 1, name: "New" }, 201);
    const cat = await createCategory("New");
    expect(cat.name).toBe("New");
    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:5000/api/categories",
      expect.objectContaining({ method: "POST" })
    );
  });

  test("deleteCategory sends DELETE", async () => {
    mockOk({ message: "deleted" });
    await deleteCategory(1);
    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:5000/api/categories/1",
      expect.objectContaining({ method: "DELETE" })
    );
  });

  test("getLinks with category filter", async () => {
    mockOk([]);
    await getLinks(5);
    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:5000/api/links?category_id=5",
      expect.anything()
    );
  });

  test("createLink sends POST with body", async () => {
    mockOk({ id: 1, name: "G", url: "https://g.com", category_id: 1 }, 201);
    const link = await createLink({ name: "G", url: "https://g.com", category_id: 1 });
    expect(link.name).toBe("G");
  });

  test("updateLink sends PUT", async () => {
    mockOk({ id: 1, name: "Updated" });
    const link = await updateLink(1, { name: "Updated" });
    expect(link.name).toBe("Updated");
  });

  test("deleteLink sends DELETE", async () => {
    mockOk({ message: "deleted" });
    await deleteLink(1);
    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:5000/api/links/1",
      expect.objectContaining({ method: "DELETE" })
    );
  });

  test("throws on error response", async () => {
    mockError("not found", 404);
    await expect(getCategories()).rejects.toThrow("not found");
  });
});
