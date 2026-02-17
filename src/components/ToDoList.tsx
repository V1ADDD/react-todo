import { useState } from 'react';
import { Button, TextField, List, ListItem, ListItemText, Checkbox} from '@mui/material';
import type { TodoItem } from './ToDoItem';

interface TodoListProps {
    todoItemList: TodoItem[];
    onRemove: (id: string) => void;
    onToggle: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todoItemList, onRemove, onToggle }) => {
    return (
        <List>
            {todoItemList.map((todo) => (
                <ListItem key={todo.id} secondaryAction={
                    <Button onClick={() => onRemove(todo.id)} color='secondary' size='small'>
                        Remove
                    </Button>
                }>
                <Checkbox
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                />
                <ListItemText style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                    {todo.text}
                </ListItemText>
                </ListItem>
            ))}
        </List>
    )
};

export default TodoList;