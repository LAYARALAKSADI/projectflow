import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2, Calendar, User, MessageSquare, Paperclip, MoreHorizontal } from 'lucide-react';
import useTaskStore from '../store/taskStore';

const priorityConfig = {
  high: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)', label: 'High' },
  medium: { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)', label: 'Medium' },
  low: { color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)', label: 'Low' },
};

const TaskCard = ({ task, columnId }) => {
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const priority = priorityConfig[task.priority];

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, data: { columnId } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    transform: isDragging ? `${CSS.Transform.toString(transform)} scale(1.05)` : CSS.Transform.toString(transform),
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)}d overdue`;
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        ...styles.card,
        borderColor: isDragging ? '#6366f1' : 'rgba(255, 255, 255, 0.06)',
        boxShadow: isDragging ? '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(99, 102, 241, 0.3)' : 'none',
      }}
      {...attributes}
      {...listeners}
    >
      {/* Card Image */}
      {task.image && (
        <div style={styles.imageContainer}>
          <img src={task.image} alt={task.title} style={styles.cardImage} />
          <div style={styles.imageOverlay} />
        </div>
      )}

      <div style={styles.cardContent}>
        {/* Header */}
        <div style={styles.cardHeader}>
          <span style={{
            ...styles.priorityBadge,
            backgroundColor: priority.bg,
            color: priority.color,
            border: `1px solid ${priority.color}20`,
          }}>
            <span style={{ ...styles.priorityDot, backgroundColor: priority.color }} />
            {priority.label}
          </span>
          <div style={styles.actionButtons}>
            <button style={styles.actionBtn}>
              <MoreHorizontal size={16} color="#6b7280" />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <h3 style={styles.title}>{task.title}</h3>
        {task.description && (
          <p style={styles.description}>{task.description}</p>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div style={styles.tagsContainer}>
            {task.tags.map((tag, index) => (
              <span key={index} style={styles.tag}>{tag}</span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div style={styles.footer}>
          <div style={styles.footerLeft}>
            {task.assignee && (
              <div style={styles.assignee}>
                <img
                  src={`https://ui-avatars.com/api/?name=${task.assignee}&background=6366f1&color=fff&size=40&bold=true`}
                  alt={task.assignee}
                  style={styles.assigneeAvatar}
                />
                <span style={styles.assigneeName}>{task.assignee}</span>
              </div>
            )}
            {task.dueDate && (
              <div style={{
                ...styles.dateBadge,
                color: new Date(task.dueDate) < new Date() ? '#ef4444' : '#9ca3af',
                backgroundColor: new Date(task.dueDate) < new Date() ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255,255,255,0.03)',
              }}>
                <Calendar size={13} />
                <span>{formatDate(task.dueDate)}</span>
              </div>
            )}
          </div>
          <div style={styles.footerRight}>
            <button style={styles.footerBtn}>
              <MessageSquare size={14} color="#6b7280" />
              <span>{task.comments || 0}</span>
            </button>
            <button style={styles.footerBtn}>
              <Paperclip size={14} color="#6b7280" />
              <span>{task.attachments || 0}</span>
            </button>
            <button 
              style={styles.deleteBtn}
              onClick={(e) => {
                e.stopPropagation();
                deleteTask(columnId, task.id);
              }}
            >
              <Trash2 size={14} color="#6b7280" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: 'rgba(20, 20, 30, 0.6)',
    backdropFilter: 'blur(20px)',
    border: '1.5px solid rgba(255, 255, 255, 0.06)',
    borderRadius: '16px',
    overflow: 'hidden',
    cursor: 'grab',
    marginBottom: '0.75rem',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  imageContainer: {
    position: 'relative',
    height: '160px',
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 1s ease',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    background: 'linear-gradient(transparent, rgba(20, 20, 30, 0.9))',
  },
  cardContent: {
    padding: '1rem',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.75rem',
  },
  priorityBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.25rem 0.6rem',
    borderRadius: '8px',
    fontSize: '0.7rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  priorityDot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
  },
  actionButtons: {
    display: 'flex',
    gap: '0.25rem',
  },
  actionBtn: {
    background: 'none',
    border: 'none',
    padding: '4px',
    cursor: 'pointer',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s',
  },
  title: {
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#f3f4f6',
    marginBottom: '0.4rem',
    lineHeight: '1.4',
    letterSpacing: '-0.2px',
  },
  description: {
    fontSize: '0.8rem',
    color: '#9ca3af',
    marginBottom: '0.75rem',
    lineHeight: '1.5',
  },
  tagsContainer: {
    display: 'flex',
    gap: '0.4rem',
    flexWrap: 'wrap',
    marginBottom: '0.75rem',
  },
  tag: {
    padding: '0.2rem 0.6rem',
    background: 'rgba(99, 102, 241, 0.1)',
    border: '1px solid rgba(99, 102, 241, 0.2)',
    borderRadius: '6px',
    fontSize: '0.7rem',
    color: '#818cf8',
    fontWeight: 500,
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '0.75rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
  footerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  assignee: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
  },
  assigneeAvatar: {
    width: '22px',
    height: '22px',
    borderRadius: '8px',
    border: '1.5px solid rgba(99, 102, 241, 0.4)',
  },
  assigneeName: {
    fontSize: '0.75rem',
    color: '#9ca3af',
    fontWeight: 500,
  },
  dateBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
    padding: '0.25rem 0.5rem',
    borderRadius: '8px',
    fontSize: '0.7rem',
    fontWeight: 500,
  },
  footerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  footerBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    background: 'none',
    border: 'none',
    color: '#6b7280',
    fontSize: '0.75rem',
    cursor: 'pointer',
    padding: '2px 4px',
    borderRadius: '4px',
  },
  deleteBtn: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: 'none',
    padding: '4px 6px',
    cursor: 'pointer',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.2s',
  },
};

export default TaskCard;