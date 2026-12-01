import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { todosApi } from "../api/todosApi";

const TODOS_KEY = ["todos"] as const;

export const useTodos = () => useQuery({ queryKey: TODOS_KEY, queryFn: () => todosApi.list() });

export function useCreateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (title: string) => todosApi.create(title),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TODOS_KEY }),
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => todosApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: TODOS_KEY }),
  });
}
