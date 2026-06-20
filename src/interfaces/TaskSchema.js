/**
 * Task Schema Definition
 * 
 * Represents the structure of a Task object in the TaskFlow Dashboard.
 * This serves as our mock interface/schema definition in JavaScript.
 * 
 * @typedef {Object} Task
 * @property {string} id - Unique identifier (timestamp based UUID)
 * @property {string} title - Title of the task (required)
 * @property {string} description - Detailed description of the task
 * @property {'low' | 'medium' | 'high'} priority - Priority level of the task
 * @property {'todo' | 'in-progress' | 'completed'} status - Current stage of the task
 * @property {string} category - Category tag (e.g., İş, Kişisel, Alışveriş, Eğitim)
 * @property {string} dueDate - Target completion date (YYYY-MM-DD)
 * @property {string} createdAt - Date & time when the task was created (ISO format)
 */

export const TaskSchema = {
  id: '',
  title: '',
  description: '',
  priority: 'medium', // Default: low, medium, high
  status: 'todo',     // Default: todo, in-progress, completed
  category: 'Kişisel', // Default categories: İş, Kişisel, Alışveriş, Eğitim
  dueDate: '',
  createdAt: ''
};

/**
 * Validates a task object against the schema rules.
 * Returns an object with the validation status and error messages.
 * 
 * @param {Partial<Task>} task 
 * @returns {{isValid: boolean, errors: Record<string, string>}}
 */
export function validateTask(task) {
  const errors = {};
  
  if (!task.title || task.title.trim() === '') {
    errors.title = 'Görev başlığı boş bırakılamaz.';
  } else if (task.title.length > 50) {
    errors.title = 'Görev başlığı en fazla 50 karakter olabilir.';
  }

  if (task.description && task.description.length > 200) {
    errors.description = 'Görev açıklaması en fazla 200 karakter olabilir.';
  }

  if (!task.category || task.category.trim() === '') {
    errors.category = 'Bir kategori seçmelisiniz.';
  }

  const validPriorities = ['low', 'medium', 'high'];
  if (task.priority && !validPriorities.includes(task.priority)) {
    errors.priority = 'Geçersiz öncelik seviyesi.';
  }

  const validStatuses = ['todo', 'in-progress', 'completed'];
  if (task.status && !validStatuses.includes(task.status)) {
    errors.status = 'Geçersiz görev durumu.';
  }

  if (!task.dueDate) {
    errors.dueDate = 'Son teslim tarihi seçilmelidir.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
