import { Box, Button, TextField, type TextFieldVariants } from "@mui/material";
import { useState } from "react";

interface FormProps {
    label: string;
    onClick: (newTodoItem: string) => void;
    variant: TextFieldVariants;
    buttonText: string;
}

const Form: React.FC<FormProps> = ({ label, onClick, variant, buttonText }) => {
    const [newTodo, setNewTodo] = useState('');
    return (
        <Box display='flex' gap={2} mb={3}>
            <TextField
                label={label}
                variant={variant}
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                fullWidth
            />
            <Button
                variant='contained'
                color='primary'
                onClick={()=>{
                    onClick(newTodo);
                    setNewTodo('');
                }}
            >
                {buttonText}
            </Button>
        </Box>
)};

export default Form;