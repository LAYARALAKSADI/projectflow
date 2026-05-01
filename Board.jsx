import { DndContext, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import Column from './Column';
import useTaskStore from '../store/taskStore';

const Board = ({ onAddTask }) => {
  const { tasks, columns, columnOrder, moveTask } = useTaskStore();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const sourceColId = active.data.current.columnId;
    const destColId = over.data.current?.columnId || over.id;

    if (sourceColId && destColId) {
      const sourceTasks = tasks[sourceColId];
      const destTasks = tasks[destColId];

      const activeIndex = sourceTasks.findIndex((t) => t.id === active.id);
      const overIndex = destTasks.findIndex((t) => t.id === over.id);

      const newIndex = overIndex >= 0 ? overIndex : destTasks.length;

      moveTask(active.id, sourceColId, destColId, newIndex);
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div style={{
        background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.02) 0%, transparent 50%)',
        padding: '2rem',
        minHeight: 'calc(100vh - 72px)',
        display: 'flex',
        gap: '1.5rem',
        overflowX: 'auto',
        alignItems: 'flex-start',
      }}>
        {columnOrder.map((columnId) => (
          <Column key={columnId} column={columns[columnId]} tasks={tasks[columnId]} onAddTask={onAddTask} />
        ))}
      </div>
    </DndContext>
  );
};

export default Board;