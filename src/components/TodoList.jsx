import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { todos, filter } = useSelector((state) => state);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div>
      <p>Total: {filteredTodos.length}</p>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}