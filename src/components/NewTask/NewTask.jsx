import { useState } from 'react';
import './NewTask.scss';

function NewTask({ addTask, failedTasks, updateTaskStatus }) {
  const [taskName, setTaskName] = useState('');
  const [taskDuration, setTaskDuration] = useState(25);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!taskName.trim()) {
      setMessage('请输入任务名称');
      return;
    }
    
    if (taskDuration < 1) {
      setMessage('任务时长至少为1分钟');
      return;
    }
    
    addTask({
      name: taskName.trim(),
      duration: taskDuration,
    });
    
    setTaskName('');
    setTaskDuration(25);
    setMessage('任务添加成功！');
    
    setTimeout(() => setMessage(''), 3000);
  };

  const handleRestartTask = (taskId) => {
    updateTaskStatus(taskId, 'pending');
  };

  return (
    <div className="new-task">
      <div className="task-form-container">
        <h2>新建任务</h2>
        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label htmlFor="taskName">任务名称</label>
            <input
              type="text"
              id="taskName"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="请输入任务名称"
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="taskDuration">任务时长（分钟）</label>
            <input
              type="number"
              id="taskDuration"
              value={taskDuration}
              onChange={(e) => setTaskDuration(parseInt(e.target.value) || 0)}
              min="1"
              className="form-input"
            />
          </div>
          
          {message && (
            <div className={`message ${message.includes('成功') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}
          
          <button type="submit" className="submit-btn">
            添加任务
          </button>
        </form>
      </div>
      
      {failedTasks.length > 0 && (
        <div className="failed-tasks-container">
          <h3>失败的任务</h3>
          <div className="failed-tasks-list">
            {failedTasks.map(task => (
              <div key={task.id} className="failed-task-item">
                <div className="task-info">
                  <span className="task-name">{task.name}</span>
                  <span className="task-duration">{task.duration} 分钟</span>
                </div>
                <button 
                  className="restart-btn"
                  onClick={() => handleRestartTask(task.id)}
                >
                  重新开始
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default NewTask;
