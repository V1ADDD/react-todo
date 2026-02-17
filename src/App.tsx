import { Container, Typography } from '@mui/material';
import TodoList from './components/ToDoList';
import { useTodoList } from './components/useTodoList';
import Form from './components/Form';

function App() {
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
            <Form
                label='New Todo'
                onClick={(newTodoItem: string) => addTodo(newTodoItem)}
                variant='outlined'
                buttonText='Add'
            />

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