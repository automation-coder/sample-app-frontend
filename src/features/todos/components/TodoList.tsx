import { useDeleteTodo, useTodos } from "../hooks/useTodos";

export function TodoList() {
  const { data, isPending, isError, error, refetch } = useTodos();
  const remove = useDeleteTodo();

  if (isPending) return <p className="state">Loading…</p>;

  if (isError) {
    return (
      <div className="state">
        <p className="error" role="alert">
          Could not load todos: {error.message}
        </p>
        <button className="btn" onClick={() => refetch()}>
          Retry
        </button>
      </div>
    );
  }

  if (data.length === 0)
    return <p className="state">Nothing to do yet. Add your first todo above.</p>;

  return (
    <ul className="list">
      {data.map((todo) => (
        <li className="item" key={todo.id}>
          <span>{todo.title}</span>
          <button
            className="btn btn-ghost"
            onClick={() => remove.mutate(todo.id)}
            disabled={remove.isPending && remove.variables === todo.id}
            aria-label={`Delete ${todo.title}`}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
