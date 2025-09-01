import React from 'react'
import { API_URL } from '../../api'

function TodoItem( {todos, onDeleteTodo, onUpdateTodo} ) {
    const {id, description, completed} = todos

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
            .then((data) => onUpdateTodo(data.id, data.completed))
    }
    
    function handleDelete(id) {
        fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        })
            .then(() => onDeleteTodo(id))
    }

    return (
        <li>
            <strong>{description}</strong>
            <label>Completed?
                <input
                    type="checkbox"
                    checked={completed}
                    onChange={handleCompleted}
                />
            </label>
            <button onClick={() => handleDelete(id)}>Delete</button>
        </li>
    )
}

export default TodoItem
