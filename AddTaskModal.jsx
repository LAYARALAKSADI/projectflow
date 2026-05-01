import { useState, useRef } from 'react';
import { X, Upload, Link, Tag, Image, Plus } from 'lucide-react';
import useTaskStore from '../store/taskStore';

const AddTaskModal = ({ columnId, onClose }) => {
  const addTask = useTaskStore((state) => state.addTask);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    assignee: '',
    image: '',
    tags: [],
    comments: 0,
    attachments: 0,
  });

  const [tagInput, setTagInput] = useState('');

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      setFormData({
        ...formData,
        tags: [...(formData.tags || []), tagInput.trim()],
      });
      setTagInput('');
    }
  };

  const removeTag = (indexToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((_, index) => index !== indexToRemove),
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData({ ...formData, image: event.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const task = {
      id: `task-${Date.now()}`,
      ...formData,
    };
    addTask(columnId, task);
    onClose();
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={styles.modalHeader}>
          <div>
            <h2 style={styles.modalTitle}>Create New Task</h2>
            <p style={styles.modalSubtitle}>Add a new task to your board</p>
          </div>
          <button onClick={onClose} style={styles.closeButton}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Image Upload */}
          <div style={styles.imageUploadSection}>
            {formData.image ? (
              <div style={styles.imagePreview}>
                <img src={formData.image} alt="Preview" style={styles.previewImg} />
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, image: '' })}
                  style={styles.removeImage}
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div
                style={styles.uploadArea}
                onClick={() => fileInputRef.current?.click()}
              >
                <Image size={24} color="#6b7280" />
                <p style={styles.uploadText}>Add cover image</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </div>
            )}
          </div>

          {/* Title */}
          <div style={styles.field}>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Task title *"
              required
              style={styles.titleInput}
              autoFocus
            />
          </div>

          {/* Description */}
          <div style={styles.field}>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Add description..."
              rows="3"
              style={styles.textarea}
            />
          </div>

          {/* Tags */}
          <div style={styles.field}>
            <div style={styles.tagsInputContainer}>
              {formData.tags?.map((tag, index) => (
                <span key={index} style={styles.tag}>
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(index)}
                    style={styles.removeTag}
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="Add tags (press Enter)"
                style={styles.tagInput}
              />
            </div>
          </div>

          {/* Grid Fields */}
          <div style={styles.gridFields}>
            <div style={styles.field}>
              <label style={styles.label}>Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                style={styles.select}
              >
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Due Date</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Assignee</label>
              <input
                type="text"
                value={formData.assignee}
                onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
                placeholder="Assign to..."
                style={styles.input}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div style={styles.buttonGroup}>
            <button type="button" onClick={onClose} style={styles.cancelButton}>
              Cancel
            </button>
            <button type="submit" style={styles.submitButton}>
              <Plus size={18} />
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '2rem',
    animation: 'fadeIn 0.2s ease',
  },
  modal: {
    background: '#1a1a24',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '20px',
    padding: '2rem',
    width: '100%',
    maxWidth: '540px',
    maxHeight: '90vh',
    overflowY: 'auto',
    boxShadow: '0 40px 80px rgba(0, 0, 0, 0.6)',
    animation: 'fadeInUp 0.3s ease',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '2rem',
  },
  modalTitle: {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#f3f4f6',
    marginBottom: '0.25rem',
    letterSpacing: '-0.5px',
  },
  modalSubtitle: {
    fontSize: '0.85rem',
    color: '#6b7280',
    fontWeight: 500,
  },
  closeButton: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    color: '#9ca3af',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  imageUploadSection: {
    marginBottom: '0.5rem',
  },
  imagePreview: {
    position: 'relative',
    borderRadius: '12px',
    overflow: 'hidden',
    maxHeight: '200px',
  },
  previewImg: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  removeImage: {
    position: 'absolute',
    top: '0.75rem',
    right: '0.75rem',
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    background: 'rgba(0, 0, 0, 0.6)',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(4px)',
  },
  uploadArea: {
    border: '2px dashed rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '2rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.3s',
    background: 'rgba(255, 255, 255, 0.02)',
  },
  uploadText: {
    color: '#6b7280',
    fontSize: '0.85rem',
    fontWeight: 500,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  titleInput: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1.5px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    padding: '0.875rem 1rem',
    color: '#f3f4f6',
    fontSize: '1rem',
    fontWeight: 500,
    outline: 'none',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    transition: 'all 0.3s',
  },
  textarea: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1.5px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    padding: '0.875rem 1rem',
    color: '#e5e7eb',
    fontSize: '0.9rem',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    minHeight: '80px',
  },
  tagsInputContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    padding: '0.75rem',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1.5px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    minHeight: '48px',
    alignItems: 'center',
  },
  tag: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.35rem',
    padding: '0.3rem 0.6rem',
    background: 'rgba(99, 102, 241, 0.15)',
    border: '1px solid rgba(99, 102, 241, 0.3)',
    borderRadius: '8px',
    fontSize: '0.8rem',
    color: '#818cf8',
    fontWeight: 500,
  },
  removeTag: {
    background: 'none',
    border: 'none',
    color: '#818cf8',
    cursor: 'pointer',
    padding: '0',
    display: 'flex',
  },
  tagInput: {
    background: 'none',
    border: 'none',
    color: '#e5e7eb',
    fontSize: '0.85rem',
    outline: 'none',
    flex: 1,
    minWidth: '120px',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
  },
  gridFields: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1rem',
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '0.25rem',
  },
  select: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1.5px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    padding: '0.7rem',
    color: '#e5e7eb',
    fontSize: '0.85rem',
    outline: 'none',
    cursor: 'pointer',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
  },
  input: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1.5px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    padding: '0.7rem',
    color: '#e5e7eb',
    fontSize: '0.85rem',
    outline: 'none',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
  },
  buttonGroup: {
    display: 'flex',
    gap: '0.75rem',
    justifyContent: 'flex-end',
    marginTop: '0.5rem',
    paddingTop: '1rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
  },
  cancelButton: {
    padding: '0.75rem 1.5rem',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    color: '#9ca3af',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  submitButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    border: 'none',
    color: 'white',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)',
  },
};

export default AddTaskModal;