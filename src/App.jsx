import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import TodoItem from "./components/TodoItem";

const PerformanceNotes = lazy(() => import("./components/PerformanceNotes"));

const initialTodos = Array.from({ length: 120 }, (_, index) => ({
  id: index + 1,
  text: `Optimization task ${index + 1}`,
  completed: index % 5 === 0
}));

export default function App() {
  const [todos, setTodos] = useState(initialTodos);
  const [search, setSearch] = useState("");
  const [showNotes, setShowNotes] = useState(false);

  const filteredTodos = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return todos;
    return todos.filter((todo) => todo.text.toLowerCase().includes(query));
  }, [todos, search]);

  const toggleTodo = useCallback((id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }, []);

  const pendingCount = useMemo(
    () => todos.filter((todo) => !todo.completed).length,
    [todos]
  );

  return (
    <main className="app">
      <section className="card">
        <header>
          <div>
            <p className="eyebrow">React Performance Assignment</p>
            <h1>Optimized Todo List</h1>
            <p className="subtitle">
              React.memo + useMemo + useCallback + lazy loading
            </p>
          </div>
          <div className="metric">
            <strong>{pendingCount}</strong>
            <span>pending</span>
          </div>
        </header>

        <div className="toolbar">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks..."
          />
          <button onClick={() => setShowNotes((value) => !value)}>
            {showNotes ? "Hide Notes" : "Show Optimization Notes"}
          </button>
        </div>

        {showNotes && (
          <Suspense fallback={<p className="loading">Loading notes...</p>}>
            <PerformanceNotes />
          </Suspense>
        )}

        <ul className="list">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>

        <footer>
          <span>{filteredTodos.length} visible tasks</span>
          <span>Use React DevTools Profiler to compare renders.</span>
        </footer>
      </section>
    </main>
  );
}
