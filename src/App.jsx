import { useState } from 'react'
import './App.css'

// =============================================================================
// EXERCISE 1: Creating Your First Component
// =============================================================================
// Components are the building blocks of React applications.
// They are JavaScript functions that return JSX (HTML-like syntax).

// TODO 1.1: Create a Welcome component that displays a welcome message
// Hint: function ComponentName() { return <div>content</div> }
function Welcome() {
  // TODO: Return a <div> with an <h2> saying "Welcome to React Fundamentals!"
  return <div>
    <h2>Welcome to React Fundamentals!</h2>
    </div>
}

// =============================================================================
// EXERCISE 2: Using Props
// =============================================================================
// Props let you pass data from parent to child components.
// Props are like function parameters.

// TODO 2.1: Create a Greeting component that accepts a 'name' prop
// Example usage: <Greeting name="Alice" />
function Greeting({name}) {
  // The 'name' prop is declared in the function parameter using destructuring
  // This extracts the 'name' property from the props object
  return <p>Hello, {name}!</p>
}



// TODO 2.2: Create a StudentCard component with multiple props
// It should accept: name, course, and year
function StudentCard({ name, course, year }) {
  // TODO: Display the student information in a nicely formatted way
  // Hint: You can destructure props like shown in the function parameters above
  return (
    <div className="card">
      <h3>{name}</h3>
      <p><strong>Course:</strong> {course}</p>
      <p><strong>Year:</strong> {year}</p>
    </div>
  )
}

// =============================================================================
// EXERCISE 3: State Management
// =============================================================================
// State allows components to remember information and re-render when it changes.

function Counter() {
  // TODO 3.1: Create a state variable called 'count' with initial value 0

const [count, setCount] = useState(0)


  
  // TODO 3.2: Create a function that increments the count
  const increment = () => {
    setCount(count +1)
  }

  // TODO 3.3: Create a function that decrements the count
  const decrement = () => {
    setCount(count - 1)
  }

  // TODO 3.4: Create a reset function that sets count back to 0
  const reset = () => {
    setCount(0)
  }

  return (
    <div className="counter">
      <h3>Counter: {count}</h3>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

// =============================================================================
// EXERCISE 4: Conditional Rendering
// =============================================================================
// Show different content based on conditions.

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // TODO 4.1: Display "Welcome back!" if logged in, otherwise "Please log in"
  // TODO 4.2: Add a button that toggles the login status
  // Hint: Use setIsLoggedIn(!isLoggedIn) to toggle
  
  let message
  let buttonText
  
  if (isLoggedIn) {
    message = <p>Welcome back!</p>
    buttonText = 'Log Out'
  } else {
    message = <p>Please log in</p>
    buttonText = 'Log In'
  }
  
  return (
    <div className="login-status">
      {message}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {buttonText}
      </button>
    </div>
  )
}

// =============================================================================
// EXERCISE 5: Lists and Keys
// =============================================================================
// Rendering arrays of data is common in React.

function TodoList() {
  // Sample todo items
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Master hooks', completed: false }
  ])

  // Function to toggle todo completion
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // TODO 5.1: Render the list of todos using .map()
  // Hint: todos.map(todo => <li key={todo.id}>{todo.text}</li>)
  
  // BONUS TODO 5.2: Add a checkbox to mark todos as completed
  // Change the style/appearance of completed todos

  return (
    <div className="todo-list">
      <h3>My Todo List</h3>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none', opacity: todo.completed ? 0.6 : 1 }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            /> 
            <span style={{ marginLeft: '8px' }}>{todo.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// =============================================================================
// EXERCISE 6: Forms and Input Handling
// =============================================================================
// Handle user input with controlled components.

function NameForm() {
  const [name, setName] = useState('')
  const [submittedName, setSubmittedName] = useState('')

  // TODO 6.1: Create a handleSubmit function
  const handleSubmit = (e) => {
    e.preventDefault() // Prevents page reload
    // TODO: Set submittedName to the current name value
    setSubmittedName(name)
    // TODO: Clear the input by setting name to empty string
    setName('')
  }

  return (
    <div className="name-form">
      <form onSubmit={handleSubmit}>
        {/* TODO 6.2: Create an input that updates the name state */}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
        
        {/* TODO 6.3: Add a submit button */}
        <button type="submit">Submit</button>
      </form>
      
      {/* TODO 6.4: Display the submitted name below the form */}
      {submittedName && <p>Hello, {submittedName}!</p>}
    </div>
  )
}

// =============================================================================
// Main App Component
// =============================================================================

function App() {
  return (
    <div className="app">
      <header>
        <h1>🎓 React Fundamentals - Assignment 1</h1>
        <p>Complete the TODOs in each exercise below</p>
      </header>

      <main>
        <section className="exercise">
          <h2>Exercise 1: Basic Component</h2>
          <Welcome />
        </section>

        <section className="exercise">
          <h2>Exercise 2: Props</h2>
          <Greeting name="Armin" />
          <StudentCard name="Rudi Rüssel" course="Veterinary Medicine" year="2024" />
          <StudentCard name="ABC Bär" course="German studies" year="2023" />
          <StudentCard name="Tom Turbo" course="Engineering" year="2025" />
        </section>

        <section className="exercise">
          <h2>Exercise 3: State Management</h2>
          <Counter />
        </section>

        <section className="exercise">
          <h2>Exercise 4: Conditional Rendering</h2>
          <LoginStatus />
        </section>

        <section className="exercise">
          <h2>Exercise 5: Lists</h2>
          <TodoList />
        </section>

        <section className="exercise">
          <h2>Exercise 6: Forms</h2>
          <NameForm />
        </section>
      </main>

      <footer>
        <p>💡 Check the browser console for any errors</p>
        <p>💾 Remember to save your work regularly</p>
      </footer>
    </div>
  )
}

export default App
