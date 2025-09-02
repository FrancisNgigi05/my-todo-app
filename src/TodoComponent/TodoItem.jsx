import React, { useState } from 'react'
import { API_URL } from '../../api'

function TodoItem( {todos, onDeleteTodo, onUpdateTodo} ) {
    const {id, description, completed} = todos;
    const [isEditing, setIsEditing] = useState(false);
    const [newDescription, setNewDescription] = useState(description);

    function handleCompleted() {
        const todoObj = {
            ...todos,
            completed: !todos.completed
        }

        fetch(`${API_URL}/${id}`,{
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(todoObj)
        })
            .then((r) => r.json())
            .then((data) => onUpdateTodo(data.id, data.completed, data.description))
    }
    
    function handleDelete(id) {
        fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })
            .then(() => onDeleteTodo(id))
    }

    function handleSave() {
        const updatedTodo = {...todos, description: newDescription}

        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedTodo)
        })
            .then((r) => r.json())
            .then((data) => {
                onUpdateTodo(data.id, data.completed, data.description)
                setIsEditing(false)
            })
    }

    return (
        <li>
            {isEditing ? (
                <>
                    <input
                        type="text"
                        value={newDescription}
                        onChange={e => setNewDescription(e.target.value)}
                    />
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setIsEditing(false)}>Cancle</button>
                </>
            ) : 
            (
                <>
                    <strong>{description}</strong>
                    <label>Completed?
                        <input
                            type="checkbox"
                            checked={completed}
                            onChange={handleCompleted}
                        />
                    </label>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                    <button onClick={() => handleDelete(id)}>Delete</button>
                </>
            )}
        </li>
    )
}

export default TodoItem
