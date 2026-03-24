import Filter from "./components/Filter";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>Redux Todo App</h2>
      <TodoInput />
      <Filter />
      <TodoList />
    </div>
  );
}
