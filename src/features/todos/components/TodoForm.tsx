import { useState, type FormEvent } from "react";
import { useCreateTodo } from "../hooks/useTodos";

export function TodoForm() {
  const [title, setTitle] = useState("");
  const create = useCreateTodo();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) return;
    create.mutate(title.trim(), { onSuccess: () => setTitle("") });
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Add todo">
      <div className="form">
        <input
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          maxLength={200}
          aria-label="Todo title"
        />
        <button className="btn" type="submit" disabled={create.isPending}>
          {create.isPending ? "Adding…" : "Add"}
        </button>
      </div>
      {create.isError && (
        <p className="error" role="alert">
          {create.error.message}
        </p>
      )}
    </form>
  );
}
