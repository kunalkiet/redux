import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()

  const addTodo = (event) => {
    event.preventDefault()

    if (!text.trim()) {
      return
    }

    dispatch({ type: 'ADD_TODO', payload: text.trim() })
    setText('')
  }

  return (
    <main className="todo-app">
      <section className="todo-panel">
        <div className="todo-header">
          <p>Redux Demo</p>
          <h1>Todo List</h1>
        </div>

        <form className="todo-form" onSubmit={addTodo}>
          <input
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Add a new todo"
          />
          <button type="submit">Add</button>
        </form>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <li className="empty-message">No todos yet</li>
          ) : (
            todos.map((item) => (
              <li className="todo-item" key={item.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: item.id })}
                  />
                  <span className={item.completed ? 'completed' : ''}>{item.text}</span>
                </label>
                <button
                  className="delete-btn"
                  type="button"
                  onClick={() => dispatch({ type: 'DELETE_TODO', payload: item.id })}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  )
}

export default App
