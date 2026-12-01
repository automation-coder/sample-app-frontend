import { TodosPage } from "./features/todos/TodosPage";

export default function App() {
  return (
    <>
      <header className="header">Todo App</header>
      <main className="container">
        <TodosPage />
      </main>
    </>
  );
}
