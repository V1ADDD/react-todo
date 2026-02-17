import { Button, List, ListItem, ListItemText, Checkbox, Container, Box, TextField} from '@mui/material';
import type { TodoItem } from './ToDoItem';
import Form from './Form';

interface TodoListProps {
    todoItemList: TodoItem[];
    onRemove: (id: string) => void;
    onToggleEditMode: (id: string) => void;
    onEdit: (id: string, newTodo: string) => void;
    onToggle: (id: string) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todoItemList, onRemove, onToggleEditMode, onEdit, onToggle }) => {
    return (
        <List>
            {todoItemList.map((todo) => (
                <Container maxWidth='md'>
                    <ListItem key={todo.id} secondaryAction={
                        <Container maxWidth='xs'>
                            <Button onClick={() => {
                                onToggleEditMode(todo.id);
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
                    <Box sx={{ display: todo.editMode ? 'block' : 'none'}}>
                        <Form
                            label='New Text'
                            onClick={(newTodoItem: string)=>{
                                onEdit(todo.id, newTodoItem)
                            }}
                            variant='standard'
                            buttonText='Edit'
                        />
                    </Box>
                </Container>
            ))}
        </List>
    )
};

export default TodoList;