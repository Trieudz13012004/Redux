import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/Actions";

export default function TodoInput() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText("");
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nhập công việc..."
      />
      <button onClick={handleAdd} disabled={!text.trim()}>
        Add
      </button>
    </div>
  );
}