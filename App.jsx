import { useState } from 'react';
import Header from './components/Header';
import Board from './components/Board';
import AddTaskModal from './components/AddTaskModal';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColumn, setSelectedColumn] = useState('todo');

  const handleAddTask = (columnId = 'todo') => {
    setSelectedColumn(columnId);
    setIsModalOpen(true);
  };

  return (
    <div className="app">
      <Header onAddTask={() => handleAddTask('todo')} />
      <Board onAddTask={handleAddTask} />
      
      {isModalOpen && (
        <AddTaskModal 
          columnId={selectedColumn} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  );
}

export default App;