import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './HeaderComponent/Header'
import { API_URL } from '../api'
import AddTodoForm from './FormComponent/AddTodoForm'
import TodoList from './TodoComponent/TodoList'

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((r) => r.json())
      .then((data) => setTodos(data))
  }, [])

  function addTodo(todoObj) {
    setTodos([...todos, todoObj])
  }

  function updateTodo(id, completed, description) {
    const updatedTodo = todos.map((todo) => {
      if(todo.id === id) {
        return {...todo, completed, description}
      }
      else {
        return todo
      }
    })
    setTodos(updatedTodo)
  }

  function deleteTodo(id) {
    const updatedTodos = todos.filter((todo) => todo.id !== id)
    setTodos(updatedTodos)
  }

  return (
    <div>
      <Header />
      <AddTodoForm onAddTodo={addTodo}/>
      <TodoList todos={todos} onDeleteTodo={deleteTodo} onUpdateTodo={updateTodo}/>
    </div>
  )
}

export default App
