import { createSlice } from "@reduxjs/toolkit";

const todosSlice = createSlice({
  name: "todos",
  initialState: {
    list: [],
    filter: "All",
  },
  reducers: {
    addTodo: (state, action) => {
      state.list.push({
        id: Date.now(),
        title: action.payload,
        completed: false,
      });
    },
    deleteTodo: (state, action) => {
      state.list = state.list.filter(todo => todo.id !== action.payload);
    },
    toggleTodo: (state, action) => {
      const t = state.list.find(todo => todo.id === action.payload);
      t.completed = !t.completed;
    },
    updateTodo: (state, action) => {
      const { id, title } = action.payload;
      const t = state.list.find(todo => todo.id === id);
      t.title = title;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { addTodo, deleteTodo, toggleTodo, updateTodo, setFilter } =
  todosSlice.actions;

export default todosSlice.reducer;
