import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TaskHistory } from "@/features/tasks/components/TaskHistory/TaskHistory";

const mocks = vi.hoisted(() => ({
  useTaskHistory: vi.fn(),
}));

vi.mock("@/features/tasks/hooks/use-task-history", () => ({
  useTaskHistory: mocks.useTaskHistory,
}));

describe("TaskHistory Task context", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.useTaskHistory.mockReturnValue({
      entries: [],
      meta: { page: 1, limit: 20, total: 0, totalPages: 0 },
      page: 1,
      loading: false,
      error: null,
      setPage: vi.fn(),
      refresh: vi.fn(),
    });
  });

  it("displays the authoritative Task title as compact history context", () => {
    render(<TaskHistory taskId="task-1" taskTitle="Stock Transfer" />);

    const context = document.querySelector("[data-task-history-task-context]");
    expect(context).toHaveTextContent("Stock Transfer");
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });

  it("omits the context line when no title is supplied", () => {
    render(<TaskHistory taskId="task-1" />);

    expect(document.querySelector("[data-task-history-task-context]")).toBeNull();
  });
});
