import React, { useState } from 'react';
import { Search, Plus, Filter, RotateCcw, AlertCircle } from 'lucide-react';
import TaskCard from '../components/TaskCard';
import StatsSummary from '../components/StatsSummary';

const CATEGORIES = ['Hepsi', 'İş', 'Kişisel', 'Alışveriş', 'Eğitim', 'Diğer'];
const PRIORITIES = [
  { value: 'all', label: 'Tüm Öncelikler' },
  { value: 'low', label: 'Düşük Öncelik' },
  { value: 'medium', label: 'Orta Öncelik' },
  { value: 'high', label: 'Yüksek Öncelik' }
];

export default function Dashboard({ tasks, onDelete, onEdit, onStatusChange, onAddNewClick }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Hepsi');
  const [selectedPriority, setSelectedPriority] = useState('all');

  // Filter Logic
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
      
    const matchesCategory = 
      selectedCategory === 'Hepsi' || task.category === selectedCategory;
      
    const matchesPriority = 
      selectedPriority === 'all' || task.priority === selectedPriority;

    return matchesSearch && matchesCategory && matchesPriority;
  });

  // Group tasks by status
  const todoTasks = filteredTasks.filter(t => t.status === 'todo');
  const inProgressTasks = filteredTasks.filter(t => t.status === 'in-progress');
  const completedTasks = filteredTasks.filter(t => t.status === 'completed');

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Hepsi');
    setSelectedPriority('all');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
            TaskFlow Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Günlük hedeflerinizi belirleyin, işlerinizi kolayca yönetin.
          </p>
        </div>
        
        <button
          onClick={() => onAddNewClick()}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white rounded-xl font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300 transform active:scale-95 self-start md:self-auto"
        >
          <Plus className="w-5 h-5" />
          Yeni Görev Ekle
        </button>
      </div>

      {/* Stats Summary Component */}
      <StatsSummary tasks={tasks} />

      {/* Filters Panel */}
      <div className="glass-panel p-5 rounded-2xl mb-8 space-y-4 border-slate-800/80">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          {/* Search Input */}
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-500 w-4.5 h-4.5" />
            <input
              type="text"
              placeholder="Görev adı veya açıklama ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900/60 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition"
            />
          </div>

          {/* Selector Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {/* Priority Selector */}
            <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-1.5 rounded-xl border border-slate-800/60 w-full sm:w-auto">
              <Filter className="w-4 h-4 text-slate-500" />
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="bg-transparent border-none text-slate-300 text-sm focus:outline-none focus:ring-0 cursor-pointer w-full sm:w-auto"
              >
                {PRIORITIES.map(p => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </select>
            </div>

            {/* Reset Filters Icon */}
            {(searchTerm || selectedCategory !== 'Hepsi' || selectedPriority !== 'all') && (
              <button
                onClick={handleResetFilters}
                title="Filtreleri Sıfırla"
                className="p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-850 hover:border-slate-800 transition"
              >
                <RotateCcw className="w-4.5 h-4.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider mr-2 hidden sm:inline">
            Kategoriler:
          </span>
          <div className="flex gap-2">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-xs font-medium px-4 py-2 rounded-xl transition border whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-purple-500/15 border-purple-500/40 text-purple-300'
                    : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Task Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Todo Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
              <h3 className="text-lg font-bold text-slate-300">Yapılacaklar</h3>
              <span className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded-md font-semibold">
                {todoTasks.length}
              </span>
            </div>
            <button 
              onClick={() => onAddNewClick('todo')} 
              className="p-1 rounded-md text-slate-500 hover:text-white hover:bg-slate-800/50 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {todoTasks.length > 0 ? (
              todoTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={onDelete}
                  onEdit={onEdit}
                  onStatusChange={onStatusChange}
                />
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-slate-800/60 rounded-2xl text-slate-500 text-sm">
                Yapılacak görev yok
              </div>
            )}
          </div>
        </div>

        {/* In Progress Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 pulse-dot" />
              <h3 className="text-lg font-bold text-slate-300 font-medium">Devam Edenler</h3>
              <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md font-semibold">
                {inProgressTasks.length}
              </span>
            </div>
            <button 
              onClick={() => onAddNewClick('in-progress')}
              className="p-1 rounded-md text-slate-500 hover:text-white hover:bg-slate-800/50 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {inProgressTasks.length > 0 ? (
              inProgressTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={onDelete}
                  onEdit={onEdit}
                  onStatusChange={onStatusChange}
                />
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-slate-800/60 rounded-2xl text-slate-500 text-sm">
                Devam eden görev yok
              </div>
            )}
          </div>
        </div>

        {/* Completed Column */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <h3 className="text-lg font-bold text-slate-300">Tamamlananlar</h3>
              <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md font-semibold">
                {completedTasks.length}
              </span>
            </div>
            <button 
              onClick={() => onAddNewClick('completed')}
              className="p-1 rounded-md text-slate-500 hover:text-white hover:bg-slate-800/50 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {completedTasks.length > 0 ? (
              completedTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={onDelete}
                  onEdit={onEdit}
                  onStatusChange={onStatusChange}
                />
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-slate-800/60 rounded-2xl text-slate-500 text-sm">
                Tamamlanmış görev yok
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Empty State warning for search result */}
      {filteredTasks.length === 0 && tasks.length > 0 && (
        <div className="glass-panel p-8 rounded-2xl text-center border border-dashed border-slate-800 mt-8 max-w-md mx-auto">
          <AlertCircle className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <h4 className="font-bold text-white text-base">Eşleşen Görev Bulunamadı</h4>
          <p className="text-sm text-slate-400 mt-1">
            Seçtiğiniz filtreler veya arama terimi ile eşleşen bir görev yok.
          </p>
          <button
            onClick={handleResetFilters}
            className="mt-4 text-xs font-semibold px-4 py-2 bg-slate-900 border border-slate-800 text-purple-400 hover:text-purple-300 hover:border-purple-500/50 rounded-xl transition"
          >
            Filtreleri Sıfırla
          </button>
        </div>
      )}
    </div>
  );
}
