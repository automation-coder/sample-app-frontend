import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TodosPage } from "./TodosPage";
import { todosApi } from "./api/todosApi";

vi.mock("./api/todosApi");

function renderPage() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <TodosPage />
    </QueryClientProvider>,
  );
}

describe("TodosPage", () => {
  beforeEach(() => vi.resetAllMocks());

  it("renders todos returned by the API", async () => {
    vi.mocked(todosApi.list).mockResolvedValue([
      { id: "1", title: "Learn Azure", isDone: false, createdAtUtc: "2026-12-01T00:00:00Z" },
    ]);
    renderPage();
    expect(await screen.findByText("Learn Azure")).toBeInTheDocument();
  });

  it("shows an empty state when there are no todos", async () => {
    vi.mocked(todosApi.list).mockResolvedValue([]);
    renderPage();
    expect(await screen.findByText(/nothing to do yet/i)).toBeInTheDocument();
  });
});
