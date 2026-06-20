import React, { useState, useEffect } from 'react';
import Dashboard from './pages/Dashboard';
import TaskForm from './components/TaskForm';

// Initial Mock Data to seed the application on first load
const INITIAL_TASKS = [
  {
    id: 'mock-1',
    title: 'Yeni Proje Sunumu Hazırla',
    description: 'React ve Tailwind entegrasyonu hakkında slides ve kod demosu içeren sunum taslağını oluştur.',
    priority: 'high',
    status: 'in-progress',
    category: 'İş',
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days later
    createdAt: new Date().toISOString()
  },
  {
    id: 'mock-2',
    title: 'Haftalık Market Alışverişi',
    description: 'Manav ve şarküteri reyonundan eksikleri tamamla. Organik ürünleri tercih et.',
    priority: 'low',
    status: 'completed',
    category: 'Alışveriş',
    dueDate: new Date().toISOString().split('T')[0], // Today
    createdAt: new Date().toISOString()
  },
  {
    id: 'mock-3',
    title: 'Modern Javascript Kursu Bitir',
    description: 'ES6+ modülleri, asenkron Javascript ve API çağrıları konularını pekiştir.',
    priority: 'medium',
    status: 'todo',
    category: 'Eğitim',
    dueDate: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0], // 5 days later
    createdAt: new Date().toISOString()
  }
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [prefilledStatus, setPrefilledStatus] = useState(null);

  // Load from LocalStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskflow_tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error('LocalStorage load error', e);
        setTasks(INITIAL_TASKS);
      }
    } else {
      setTasks(INITIAL_TASKS);
      localStorage.setItem('taskflow_tasks', JSON.stringify(INITIAL_TASKS));
    }
  }, []);

  // Save to LocalStorage helper
  const saveTasksToLocalStorage = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem('taskflow_tasks', JSON.stringify(newTasks));
  };

  // CREATE and UPDATE handler
  const handleSaveTask = (taskData) => {
    if (taskData.id) {
      // UPDATE (Güncelleme)
      const updatedTasks = tasks.map(t => t.id === taskData.id ? { ...t, ...taskData } : t);
      saveTasksToLocalStorage(updatedTasks);
    } else {
      // CREATE (Ekle)
      const newTask = {
        ...taskData,
        id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString()
      };
      saveTasksToLocalStorage([newTask, ...tasks]);
    }
  };

  // DELETE handler
  const handleDeleteTask = (taskId) => {
    const remainingTasks = tasks.filter(t => t.id !== taskId);
    saveTasksToLocalStorage(remainingTasks);
  };

  // UPDATE STATUS helper
  const handleStatusChange = (taskId, newStatus) => {
    const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t);
    saveTasksToLocalStorage(updatedTasks);
  };

  // Modal Triggers
  const handleOpenNewForm = (status = null) => {
    setTaskToEdit(null);
    setPrefilledStatus(status);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (task) => {
    setTaskToEdit(task);
    setPrefilledStatus(null);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Main Content */}
      <main className="flex-grow">
        <Dashboard
          tasks={tasks}
          onDelete={handleDeleteTask}
          onEdit={handleOpenEditForm}
          onStatusChange={handleStatusChange}
          onAddNewClick={handleOpenNewForm}
        />
      </main>

      {/* Footer */}
      <footer className="w-full glass-panel py-6 mt-12 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500 font-medium">
            TaskFlow Dashboard &copy; 2026 &bull; Javascript Modern Frontend Geliştirme Projesi
          </p>
          <p className="text-xs text-slate-600 mt-1">
            ReactJS, Tailwind CSS v4 ve LocalStorage kullanılarak geliştirilmiştir.
          </p>
        </div>
      </footer>

      {/* Form Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit ? taskToEdit : (prefilledStatus ? { status: prefilledStatus } : null)}
      />
    </div>
  );
}
