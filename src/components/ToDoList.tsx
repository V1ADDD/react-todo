import { Button, List, ListItem, ListItemText, Checkbox, Container, Box, TextField} from '@mui/material';
import type { TodoItem } from './ToDoItem';
import { useState } from 'react';

interface TodoListProps {
    todoItemList: TodoItem[];
    onRemove: (id: string) => void;
    onToggleEditMode: (id: string) => void;
    onEdit: (id: string, newTodo: string) => void;
    onToggle: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todoItemList, onRemove, onToggleEditMode, onEdit, onToggle }) => {
    const [newTodo, setNewTodo] = useState('');
    return (
        <List>
            {todoItemList.map((todo) => (
                <Container maxWidth='md'>
                    <ListItem key={todo.id} secondaryAction={
                        <Container maxWidth='xs'>
                            <Button onClick={() => {
                                onToggleEditMode(todo.id);
                                setNewTodo('');
                            }} color='secondary' size='small'>
                                Edit
                            </Button>
                            <Button onClick={() => onRemove(todo.id)} color='error' size='small'>
                                Remove
                            </Button>
                        </Container>
                        }>
                        <Checkbox
                            checked={todo.completed}
                            onChange={() => onToggle(todo.id)}
                        />
                        <ListItemText style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                            {todo.text}
                        </ListItemText>
                    </ListItem>
                    <Box gap={2} mb={3} sx={{ display: todo.editMode ? 'flex' : 'none'}}>
                        <TextField
                            label='New Text'
                            variant='standard'
                            value={newTodo}
                            onChange={(e) => setNewTodo(e.target.value)}
                            fullWidth
                        />
                        <Button
                            variant='contained'
                            color='primary'
                            onClick={()=>{
                                onEdit(todo.id, newTodo)
                                setNewTodo('');
                            }}
                        >
                            Edit
                        </Button>
                    </Box>
                </Container>
            ))}
        </List>
    )
};

export default TodoList;