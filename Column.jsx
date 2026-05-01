import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus, MoreHorizontal } from 'lucide-react';
import TaskCard from './TaskCard';

const Column = ({ column, tasks, onAddTask }) => {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div style={styles.column}>
      {/* Column Header */}
      <div style={styles.columnHeader}>
        <div style={styles.columnTitleSection}>
          <div style={{
            ...styles.columnDot,
            background: column.gradient || column.color,
          }} />
          <h2 style={styles.columnTitle}>{column.title}</h2>
          <span style={{
            ...styles.taskCount,
            background: `${column.color}20`,
            color: column.color,
            border: `1px solid ${column.color}30`,
          }}>
            {tasks.length}
          </span>
        </div>
        <div style={styles.headerActions}>
          <button
            onClick={() => onAddTask(column.id)}
            style={styles.addButton}
            title="Add task"
          >
            <Plus size={18} />
          </button>
          <button style={styles.moreButton}>
            <MoreHorizontal size={18} color="#6b7280" />
          </button>
        </div>
      </div>

      {/* Task List */}
      <div
        ref={setNodeRef}
        style={{
          ...styles.taskList,
          background: isOver ? 'rgba(99, 102, 241, 0.03)' : 'transparent',
          borderColor: isOver ? column.color : 'rgba(255, 255, 255, 0.03)',
          boxShadow: isOver ? `0 0 40px ${column.color}10` : 'none',
        }}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} columnId={column.id} />
          ))}
        </SortableContext>

        {/* Empty State */}
        {tasks.length === 0 && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.3">
                <rect x="15" y="20" width="50" height="40" rx="8" stroke="#6b7280" strokeWidth="2"/>
                <line x1="25" y1="32" x2="55" y2="32" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
                <line x1="25" y1="40" x2="45" y2="40" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
                <line x1="25" y1="48" x2="50" y2="48" stroke="#6b7280" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <p style={styles.emptyTitle}>No tasks yet</p>
            <p style={styles.emptySubtext}>Click the + button to create your first task</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  column: {
    minWidth: '340px',
    maxWidth: '400px',
    flex: '1 0 340px',
  },
  columnHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    padding: '0.75rem 1rem',
    background: 'rgba(20, 20, 30, 0.5)',
    borderRadius: '14px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
  },
  columnTitleSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  columnDot: {
    width: '10px',
    height: '10px',
    borderRadius: '4px',
    boxShadow: '0 0 12px currentColor',
  },
  columnTitle: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: '#f3f4f6',
    letterSpacing: '-0.3px',
  },
  taskCount: {
    padding: '0.2rem 0.6rem',
    borderRadius: '10px',
    fontSize: '0.75rem',
    fontWeight: 700,
    minWidth: '24px',
    textAlign: 'center',
  },
  headerActions: {
    display: 'flex',
    gap: '0.25rem',
  },
  addButton: {
    width: '34px',
    height: '34px',
    borderRadius: '10px',
    background: 'rgba(99, 102, 241, 0.15)',
    border: '1px solid rgba(99, 102, 241, 0.2)',
    cursor: 'pointer',
    color: '#818cf8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
  },
  moreButton: {
    width: '34px',
    height: '34px',
    borderRadius: '10px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskList: {
    minHeight: '400px',
    padding: '0.75rem',
    borderRadius: '16px',
    border: '2px solid rgba(255, 255, 255, 0.03)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem 1.5rem',
    textAlign: 'center',
  },
  emptyIcon: {
    marginBottom: '1rem',
  },
  emptyTitle: {
    color: '#6b7280',
    fontSize: '0.95rem',
    fontWeight: 600,
    marginBottom: '0.5rem',
  },
  emptySubtext: {
    color: '#4b5563',
    fontSize: '0.8rem',
    maxWidth: '200px',
    lineHeight: '1.5',
  },
};

export default Column;