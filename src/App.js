import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { getTodos, saveTodos } from './utils/localStorage';
import './styles/App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay for better UX
    const timer = setTimeout(() => {
      const savedTodos = getTodos();
      setTodos(savedTodos);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      saveTodos(todos);
    }
  }, [todos, loading]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now() + Math.random(), // More unique ID
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { 
        ...todo, 
        completed: !todo.completed,
        updatedAt: new Date().toISOString()
      } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { 
        ...todo, 
        text: newText.trim(),
        updatedAt: new Date().toISOString()
      } : todo
    ));
  };

  const clearCompleted = () => {
    if (window.confirm('Are you sure you want to clear all completed tasks?')) {
      setTodos(todos.filter(todo => !todo.completed));
    }
  };

  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = todos.length - completedCount;

  if (loading) {
    return (
      <div className="app">
        <div className="container">
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading your todos...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <Header />
        <TodoForm onAdd={addTodo} />
        <TodoList
          todos={getFilteredTodos()}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
          activeCount={activeCount}
          completedCount={completedCount}
          totalCount={todos.length}
        />
      </div>
    </div>
  );
}

export default App;