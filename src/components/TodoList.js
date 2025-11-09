import React from 'react';
import TodoItem from './TodoItem';
import '../styles/TodoList.css';

const TodoList = ({
  todos,
  onToggle,
  onDelete,
  onEdit,
  filter,
  onFilterChange,
  onClearCompleted,
  activeCount,
  completedCount
}) => {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <div className="empty-state">
          <p>No todos found. Add a new task to get started!</p>
        </div>
      ) : (
        <div className="todos-container">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
      
      <div className="todo-footer">
        <div className="todo-count">
          {activeCount} {activeCount === 1 ? 'item' : 'items'} left
        </div>
        
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => onFilterChange('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => onFilterChange('active')}
          >
            Active
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => onFilterChange('completed')}
          >
            Completed
          </button>
        </div>
        
        {completedCount > 0 && (
          <button className="clear-completed" onClick={onClearCompleted}>
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoList;