import React, { useState } from 'react'
import { API_URL } from '../../api';

function AddTodoForm( {onAddTodo} ) {
    const [description, setDescription] = useState("")

    function handleSubmit(e) {
        e.preventDefault();
        const newTodo = {
            description: description,
            completed: false
        }
        fetch(API_URL,{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newTodo)
        })
            .then((r) => r.json())
            .then((data) => onAddTodo(data))
        setDescription("")
    }
    function handleChange(e) {
        setDescription(e.target.value);
    } 
  
    return (
        <form onSubmit={handleSubmit}> 
            <label htmlFor="">Description:</label>
            <input
                type="text"
                value={description}
                onChange={(e) => handleChange(e)}
            />
            <button type='submit'>Add todo</button>
        </form>
    )
}

export default AddTodoForm
