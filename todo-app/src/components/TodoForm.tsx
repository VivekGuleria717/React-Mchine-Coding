import React, { useState } from 'react';

type TodoFormProps = {
    onAdd: (label: string) => void
}
function ToDoForm({onAdd}:TodoFormProps) {
    const [newTodo, setNewTodo] = useState("");

    const handleSubmit = () => {
        const label=newTodo.trim();
        if(!label){
            return;
        }
        onAdd(label);
        setNewTodo("");
    }

    return (
        <form
            className="todo-form"
            onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
            }}
        >
            <input
                type="text"
                placeholder="add your todo"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
            />
            <button type="submit">Submit</button>
        </form>
    )
}

export default ToDoForm