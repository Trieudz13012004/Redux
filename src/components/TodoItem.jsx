import { useDispatch } from "react-redux";
import {
  toggleTodo,
  deleteTodo,
  editTodo,
} from "../redux/Actions";
import { useState } from "react";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing) {
      dispatch(editTodo(todo.id, text));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div style={{ margin: "10px 0" }}>
      {isEditing ? (
        <input value={text} onChange={(e) => setText(e.target.value)} />
      ) : (
        <span
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            marginRight: 10,
          }}
        >
          {todo.text}
        </span>
      )}

      <button onClick={() => dispatch(toggleTodo(todo.id))}>
        Done
      </button>
      <button onClick={handleEdit}>
        {isEditing ? "Save" : "Edit"}
      </button>
      <button onClick={() => dispatch(deleteTodo(todo.id))}>
        Delete
      </button>
    </div>
  );
}