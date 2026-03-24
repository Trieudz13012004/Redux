import {
  ADD_TODO,
  TOGGLE_TODO,
  DELETE_TODO,
  EDIT_TODO,
  SET_FILTER,
  CLEAR_COMPLETED,
} from "./Actions";

const loadFromLocalStorage = () => {
  const data = localStorage.getItem("todos");
  return data ? JSON.parse(data) : [];
};

const initialState = {
  todos: loadFromLocalStorage(),
  filter: "all",
};

export const rootReducer = (state = initialState, action) => {
  let newTodos;

  switch (action.type) {
    case ADD_TODO:
      newTodos = [
        ...state.todos,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
        },
      ];
      break;

    case TOGGLE_TODO:
      newTodos = state.todos.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
      break;

    case DELETE_TODO:
      newTodos = state.todos.filter((todo) => todo.id !== action.payload);
      break;

    case EDIT_TODO:
      newTodos = state.todos.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );
      break;

    case CLEAR_COMPLETED:
      newTodos = state.todos.filter((todo) => !todo.completed);
      break;

    case SET_FILTER:
      return { ...state, filter: action.payload };

    default:
      return state;
  }

  localStorage.setItem("todos", JSON.stringify(newTodos));

  return {
    ...state,
    todos: newTodos,
  };
};