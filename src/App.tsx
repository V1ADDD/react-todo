import { useState } from 'react';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import TodoList from './components/ToDoList';
import { useTodoList } from './components/useTodoList';

function App() {
    const [newTodo, setNewTodo] = useState('');
    const { 
        todoItemList, 
        addTodo,
        editTodo,
        toggleEditMode,
        removeTodo,
        toggleComplete
    } = useTodoList();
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
                    onClick={()=>addTodo(newTodo)}
                >
                    Add
                </Button>
            </Box>

            <TodoList
                todoItemList={todoItemList}
                onRemove={removeTodo}
                onToggleEditMode={toggleEditMode}
                onEdit={editTodo}
                onToggle={toggleComplete}
            />
        </Container>
    );
}

export default App;