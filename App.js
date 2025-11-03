"use client"

import { useState } from "react"
import { View, StatusBar } from "react-native"
import { useDarkMode } from "./hooks/useDarkMode"
import TodoList from "./components/TodoList"
import AddTodo from "./components/AddTodo"
import { getThemeColors } from "./theme/colors"

/**
 * Main App Component
 * Manages todo state, theme switching, and overall app layout
 */
export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Complete online JavaScript course", completed: true },
    { id: 2, text: "Jog around the park 3x", completed: false },
    { id: 3, text: "10 minutes meditation", completed: false },
    { id: 4, text: "Read for 1 hour", completed: false },
    { id: 5, text: "Pick up groceries", completed: false },
    { id: 6, text: "Complete Todo App on Frontend Mentor", completed: false },
  ])

  const [filter, setFilter] = useState("All") // All, Active, Completed
  const { isDarkMode, toggleDarkMode } = useDarkMode()
  const colors = getThemeColors(isDarkMode)

  // Add a new todo
  const addTodo = (text) => {
    if (text.trim()) {
      const newTodo = {
        id: Math.max(...todos.map((t) => t.id), 0) + 1,
        text,
        completed: false,
      }
      setTodos([...todos, newTodo])
    }
  }

  // Toggle todo completion status
  const toggleTodo = (id) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  // Clear completed todos
  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed))
  }

  // Filter todos based on current filter
  const getFilteredTodos = () => {
    switch (filter) {
      case "Active":
        return todos.filter((todo) => !todo.completed)
      case "Completed":
        return todos.filter((todo) => todo.completed)
      default:
        return todos
    }
  }

  const filteredTodos = getFilteredTodos()
  const activeCount = todos.filter((todo) => !todo.completed).length

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={colors.background} />
      <AddTodo onAddTodo={addTodo} isDarkMode={isDarkMode} onToggleTheme={toggleDarkMode} />
      <TodoList
        todos={filteredTodos}
        onToggleTodo={toggleTodo}
        onDeleteTodo={deleteTodo}
        filter={filter}
        onSetFilter={setFilter}
        activeCount={activeCount}
        onClearCompleted={clearCompleted}
        isDarkMode={isDarkMode}
      />
    </View>
  )
}
