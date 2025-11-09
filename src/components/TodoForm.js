import React, { useState } from 'react';
import '../styles/TodoForm.css';

const TodoForm = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What needs to be done? Press Enter to add..."
          className="todo-input"
          maxLength={200}
        />
        <button 
          type="submit" 
          className="add-button"
          disabled={!text.trim()}
        >
          Add Task
        </button>
      </div>
      {text.length > 0 && (
        <div className="character-count">
          {text.length}/200 characters
        </div>
      )}
    </form>
  );
};

export default TodoForm;