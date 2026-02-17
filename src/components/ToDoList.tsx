import { useState } from 'react';
import { Button, TextField, List, ListItem, ListItemText, Checkbox} from '@mui/material';

interface TodoItem {
    id: string;
    text: string;
    completed: boolean;
}

const TodoApp = () => {
    const [todos, setTodos] = useState<TodoItem[]>([]);
    const [newTodo, setNewTodo] = useState('');

    const addTodo = () => {
        if (newTodo !== '') {
            const newId = crypto.randomUUID();
            const newTodoItem: TodoItem = {
                id: newId,
                text: newTodo,
                completed: false,
            };
            setTodos([...todos, newTodoItem]);
            setNewTodo('');
        }
    };

    const removeTodo = (id: string) => {
        const updatedTodos = todos.filter((todo) => todo.id !== id);
        setTodos(updatedTodos);
    };

    const toggleComplete = (id: string) => {
        const updatedTodos = todos.map((todo) => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        });
        setTodos(updatedTodos);
    };

    return (
        <div>
            <h1>Todo App</h1>
            <div style={{ display: 'flex', gap: '10px' }}>
                <TextField
                    label="New Todo"
                    variant='outlined'
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    fullWidth
                />
                <Button variant="contained" color="primary" onClick={addTodo}>
                    Add
                </Button>
            </div>
            <List>
                {todos.map((todo) => (
                    <ListItem key={todo.id} secondaryAction={
                        <Button onClick={() => removeTodo(todo.id)} color='secondary' size='small'>
                            Remove
                        </Button>
                    }>
                    <Checkbox
                        checked={todo.completed}
                        onChange={() => toggleComplete(todo.id)}
                    />
                    <ListItemText style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                        {todo.text}
                    </ListItemText>
                    </ListItem>
                ))}
            </List>
        </div>
    );
};

export default TodoApp;