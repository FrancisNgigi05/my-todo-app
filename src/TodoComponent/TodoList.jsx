import React from 'react'
import TodoItem from './TodoItem'

function TodoList( {todos, onDeleteTodo, onUpdateTodo} ) {
    const todosList = todos.map((todo) => (
        <TodoItem key={todo.id} todos={todo} onDeleteTodo={onDeleteTodo} onUpdateTodo={onUpdateTodo}/>
    ))

    return (
        <div>
            <h1>My Todos</h1>
            <ul>
                {todosList}
            </ul>
        </div>
    )
}

export default TodoList
