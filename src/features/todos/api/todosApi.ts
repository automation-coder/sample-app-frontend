import { http } from "../../../api/httpClient";
import type { Todo } from "../types";

export const todosApi = {
  list: () => http<Todo[]>("/api/v1/todos"),
  create: (title: string) =>
    http<Todo>("/api/v1/todos", { method: "POST", body: JSON.stringify({ title }) }),
  remove: (id: string) => http<void>(`/api/v1/todos/${id}`, { method: "DELETE" }),
};
