import React from 'react';
import { Calendar, Trash2, Edit3, CheckCircle2, Circle, Play } from 'lucide-react';

export default function TaskCard({ task, onDelete, onEdit, onStatusChange }) {
  // Priority Tag Config
  const priorityConfig = {
    low: { bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', label: 'Düşük' },
    medium: { bg: 'bg-amber-500/10 text-amber-400 border-amber-500/20', label: 'Orta' },
    high: { bg: 'bg-rose-500/10 text-rose-400 border-rose-500/20', label: 'Yüksek' }
  };

  // Status Badge Config
  const statusConfig = {
    todo: {
      border: 'border-slate-800 hover:border-slate-700/80',
      badge: 'bg-slate-800 text-slate-300',
      label: 'Yapılacak',
      icon: <Circle className="w-5 h-5 text-slate-400 hover:text-purple-400 transition" />
    },
    'in-progress': {
      border: 'border-amber-500/20 hover:border-amber-500/40',
      badge: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
      label: 'Devam Ediyor',
      icon: <Play className="w-5 h-5 text-amber-400 hover:text-emerald-400 transition animate-pulse pulse-dot" />
    },
    completed: {
      border: 'border-emerald-500/20 bg-slate-900/40 opacity-75',
      badge: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
      label: 'Tamamlandı',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />
    }
  };

  const priority = priorityConfig[task.priority] || priorityConfig.medium;
  const status = statusConfig[task.status] || statusConfig.todo;

  // Format Date for Turkish Display
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // Check if task is overdue
  const isOverdue = () => {
    if (task.status === 'completed' || !task.dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  };

  return (
    <div className={`glass-panel p-5 rounded-2xl border transition duration-300 flex flex-col justify-between h-full ${status.border} ${task.status === 'completed' ? '' : 'hover:scale-[1.01] hover:border-purple-500/30 hover:shadow-purple-500/5'}`}>
      <div>
        {/* Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700/50 font-semibold tracking-wide">
            {task.category}
          </span>
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${priority.bg}`}>
            {priority.label} Öncelik
          </span>
        </div>

        {/* Title */}
        <h4 className={`text-lg font-bold text-white mb-2 line-clamp-2 ${task.status === 'completed' ? 'line-through text-slate-400' : ''}`}>
          {task.title}
        </h4>

        {/* Description */}
        <p className={`text-sm text-slate-400 mb-5 line-clamp-3 leading-relaxed ${task.status === 'completed' ? 'opacity-50' : ''}`}>
          {task.description || 'Açıklama girilmedi.'}
        </p>
      </div>

      <div>
        {/* Date and Status Bar */}
        <div className="flex items-center justify-between border-t border-slate-800/60 pt-4 mt-auto">
          {/* Due Date */}
          <div className="flex items-center gap-2 text-xs">
            <Calendar className={`w-4 h-4 ${isOverdue() ? 'text-rose-500' : 'text-slate-400'}`} />
            <span className={isOverdue() ? 'text-rose-400 font-semibold' : 'text-slate-400'}>
              {formatDate(task.dueDate)} {isOverdue() && '(Gecikti)'}
            </span>
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-1.5">
            {/* Quick Status Toggle */}
            <button
              onClick={() => {
                if (task.status === 'todo') onStatusChange(task.id, 'in-progress');
                else if (task.status === 'in-progress') onStatusChange(task.id, 'completed');
                else onStatusChange(task.id, 'todo');
              }}
              title="Durum Değiştir"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              {status.icon}
            </button>

            {/* Edit Button */}
            <button
              onClick={() => onEdit(task)}
              title="Görevi Düzenle"
              className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-amber-400/10 transition"
            >
              <Edit3 className="w-4.5 h-4.5" />
            </button>

            {/* Delete Button */}
            <button
              onClick={() => {
                if (confirm('Bu görevi silmek istediğinize emin misiniz?')) {
                  onDelete(task.id);
                }
              }}
              title="Görevi Sil"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition"
            >
              <Trash2 className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
