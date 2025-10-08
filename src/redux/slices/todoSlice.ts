import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Todo } from "../types/todoTypes";

interface TodoState {
  todos: Todo[];
}

const initialState: TodoState = {
  todos: [],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.todos.forEach((todo) => {
        if (todo.priority === 3) {
          todo.priority = 2;
        } else if (todo.priority === 2) {
          todo.priority = 1;
        }
      });
      state.todos.push(action.payload);
    },
    updateTodo: (
      state,
      action: PayloadAction<{ id: string; text: string; priority: 1 | 2 | 3; deadline: string }>
    ) => {
      state.todos.forEach((todo) => {
        if (todo.id !== action.payload.id) {
          if (todo.priority === 3) {
            todo.priority = 2;
          } else if (todo.priority === 2) {
            todo.priority = 1;
          }
        }
      });
      const todo = state.todos.find((t) => t.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
        todo.priority = 3;
        todo.deadline = action.payload.deadline;
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTodo, updateTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;