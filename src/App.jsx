import { useState } from 'react';
import './App.scss';
import NewTask from './components/NewTask/NewTask';
import TaskWheel from './components/TaskWheel/TaskWheel';
import StressRelief from './components/StressRelief/StressRelief';

function App() {
  const [activeTab, setActiveTab] = useState('newTask');
  const [tasks, setTasks] = useState([
    { id: 1, name: '学习 React', duration: 25, status: 'pending' },
    { id: 2, name: '锻炼身体', duration: 30, status: 'pending' },
    { id: 3, name: '阅读书籍', duration: 20, status: 'pending' },
    { id: 4, name: '写代码', duration: 45, status: 'pending' },
  ]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), status: 'pending' }]);
  };

  const updateTaskStatus = (taskId, status) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status } : task
    ));
  };

  const pendingTasks = tasks.filter(task => task.status === 'pending');
  const failedTasks = tasks.filter(task => task.status === 'failed');

  const tabs = [
    { id: 'newTask', name: '新建任务' },
    { id: 'taskWheel', name: '任务大转盘' },
    { id: 'stressRelief', name: '出气包' },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">任务管理中心</h1>
      </header>
      
      <nav className="app-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.name}
          </button>
        ))}
      </nav>

      <main className="app-content">
        {activeTab === 'newTask' && (
          <NewTask addTask={addTask} tasks={tasks} updateTaskStatus={updateTaskStatus} failedTasks={failedTasks} />
        )}
        {activeTab === 'taskWheel' && (
          <TaskWheel 
            tasks={pendingTasks} 
            updateTaskStatus={updateTaskStatus} 
          />
        )}
        {activeTab === 'stressRelief' && (
          <StressRelief />
        )}
      </main>
    </div>
  );
}

export default App;
