const TODOS_STORAGE_KEY = 'todos-app-data';

export const getTodos = () => {
  try {
    const todos = localStorage.getItem(TODOS_STORAGE_KEY);
    if (todos) {
      const parsedTodos = JSON.parse(todos);
      // Validate that we got an array back
      return Array.isArray(parsedTodos) ? parsedTodos : [];
    }
    return [];
  } catch (error) {
    console.error('Error loading todos from localStorage:', error);
    // Clear corrupted data
    localStorage.removeItem(TODOS_STORAGE_KEY);
    return [];
  }
};

export const saveTodos = (todos) => {
  try {
    // Validate todos is an array before saving
    if (Array.isArray(todos)) {
      localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error saving todos to localStorage:', error);
    // Handle quota exceeded error or other storage issues
    if (error.name === 'QuotaExceededError') {
      alert('Storage is full. Please clear some data or use incognito mode.');
    }
    return false;
  }
};

export const clearTodos = () => {
  try {
    localStorage.removeItem(TODOS_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing todos from localStorage:', error);
    return false;
  }
};