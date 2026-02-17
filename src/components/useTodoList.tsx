import { useState } from "react"
import type { TodoItem } from "./ToDoItem";

export const useTodoList = () => {
    const [todoItemList, setTodoItemList] = useState<TodoItem[]>([]);

    const addTodo = (newTodo: string) => {
        if (!newTodo.trim()) return;

        const newTodoItem: TodoItem = {
            id: crypto.randomUUID(),
            text: newTodo,
            completed: false,
            editMode: false
        };
        setTodoItemList((prevTodos) => [...prevTodos, newTodoItem]);
    }

    const removeTodo = (id: string) => {
        setTodoItemList((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    };

    const toggleEditMode = (id: string) => {
        setTodoItemList((prevTodos) =>
            prevTodos.map((todo) => {
                if (todo.id === id)
                    return {
                        ...todo,
                        editMode: !todo.editMode
                    }
                return todo;
            })
        )
    };

    const editTodo = (id: string, newTodo: string) => {
        setTodoItemList((prevTodos) => 
            prevTodos.map((todo) => {
                if (todo.id === id) {
                    return {
                        ...todo,
                        editMode: false,
                        text: newTodo
                    }
                }
                return todo;
            })
        )
    }

    const toggleComplete = (id: string) => {
        setTodoItemList((prevTodos) =>
            prevTodos.map((todo) => {
                if (todo.id === id)
                    return {
                        ...todo,
                        completed: !todo.completed
                    }
                return todo;
            })
        )
    }

    return {
        todoItemList,
        addTodo,
        editTodo,
        toggleEditMode,
        removeTodo,
        toggleComplete
    }
}