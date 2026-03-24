import { useDispatch, useSelector } from "react-redux";
import { setFilter, clearCompleted } from "../redux/Actions";

export default function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.filter);
  const getStyle = (type) => ({
    backgroundColor: filter === type ? "orange" : ""
  });

  return (
    <div style={{ margin: "10px 0" }}>
      <button style={getStyle("all")} onClick={() => dispatch(setFilter("all"))}>All</button>
      <button style={getStyle("active")} onClick={() => dispatch(setFilter("active"))}>Active</button>
      <button style={getStyle("completed")} onClick={() => dispatch(setFilter("completed"))}>
        Completed
      </button>

      <button onClick={() => dispatch(clearCompleted())}>
        Clear Completed
      </button>
    </div>
  );
}
