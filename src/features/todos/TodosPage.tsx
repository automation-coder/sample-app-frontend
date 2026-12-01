import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";

export function TodosPage() {
  return (
    <section className="card">
      <h1>My Todos</h1>
      <TodoForm />
      <TodoList />
    </section>
  );
}
