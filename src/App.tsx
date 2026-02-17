import { useState } from 'react';
import TodoApp from './components/ToDoList';
import type { TodoItem } from './components/ToDoItem';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import TodoList from './components/ToDoList';

function App() {
    const [todoItemList, setTodoItemList] = useState<TodoItem[]>([]);
    const [newTodo, setNewTodo] = useState('');

    const addTodo = () => {
        if (!newTodo.trim()) return;

        const newTodoItem: TodoItem = {
            id: crypto.randomUUID(),
            text: newTodo,
            completed: false
        };
        setTodoItemList((prevTodos) => [...prevTodos, newTodoItem]);
        setNewTodo('');
    }

    const removeTodo = (id: string) => {
        setTodoItemList((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    };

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
    return (
        <Container maxWidth='sm'>
            <Typography variant='h4' align='center' gutterBottom>
                Todo App with React
            </Typography>

            <Box display='flex' gap={2} mb={3}>
                <TextField
                    label='New Todo'
                    variant='outlined'
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    fullWidth
                />
                <Button
                    variant='contained'
                    color='primary'
                    onClick={addTodo}
                >
                    Add
                </Button>
            </Box>

            <TodoList
                todoItemList={todoItemList}
                onRemove={removeTodo}
                onToggle={toggleComplete}
            />
        </Container>
    );
}

export default App;