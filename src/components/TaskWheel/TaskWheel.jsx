import { useState, useRef } from 'react';
import './TaskWheel.scss';

const WHEEL_COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'
];

function TaskWheel({ tasks, updateTaskStatus }) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [currentTask, setCurrentTask] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [countdownInterval, setCountdownInterval] = useState(null);
  const [message, setMessage] = useState('');
  const wheelRef = useRef(null);

  const startSpin = () => {
    if (tasks.length === 0) {
      setMessage('没有可选择的任务，请先添加任务！');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    
    if (isSpinning || countdown !== null) return;

    setIsSpinning(true);
    setMessage('');
    
    const randomIndex = Math.floor(Math.random() * tasks.length);
    const selectedTask = tasks[randomIndex];
    
    const sliceAngle = 360 / tasks.length;
    const targetAngle = randomIndex * sliceAngle + sliceAngle / 2;
    const totalRotation = 360 * 5 + (360 - targetAngle);
    
    const newRotation = rotation + totalRotation;
    setRotation(newRotation);
    
    setTimeout(() => {
      setIsSpinning(false);
      setCurrentTask(selectedTask);
      startCountdown(selectedTask);
    }, 4000);
  };

  const startCountdown = (task) => {
    const totalSeconds = task.duration * 60;
    setCountdown(totalSeconds);
    
    const interval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTaskFailed(task);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    setCountdownInterval(interval);
  };

  const handleTaskComplete = () => {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      setCountdownInterval(null);
    }
    
    if (currentTask) {
      updateTaskStatus(currentTask.id, 'completed');
      setMessage('任务完成！太棒了！');
      setCurrentTask(null);
      setCountdown(null);
      
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleTaskFailed = (task) => {
    updateTaskStatus(task.id, 'failed');
    setMessage('时间到！任务失败了...');
    setCurrentTask(null);
    setCountdown(null);
    
    setTimeout(() => setMessage(''), 3000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const createPieSlice = (index, total, radius, centerX, centerY) => {
    const startPercent = index / total;
    const endPercent = (index + 1) / total;
    
    const startAngle = startPercent * 2 * Math.PI - Math.PI / 2;
    const endAngle = endPercent * 2 * Math.PI - Math.PI / 2;
    
    const x1 = centerX + radius * Math.cos(startAngle);
    const y1 = centerY + radius * Math.sin(startAngle);
    const x2 = centerX + radius * Math.cos(endAngle);
    const y2 = centerY + radius * Math.sin(endAngle);
    
    const largeArcFlag = (endPercent - startPercent) > 0.5 ? 1 : 0;
    
    if (Math.abs(endPercent - startPercent - 1) < 0.0001) {
      return `M ${centerX} ${centerY - radius} A ${radius} ${radius} 0 1 1 ${centerX - 0.1} ${centerY - radius} L ${centerX} ${centerY} Z`;
    }
    
    return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} L ${centerX} ${centerY} Z`;
  };

  const getWheelSegments = () => {
    if (tasks.length === 0) return null;
    
    const radius = 150;
    const centerX = 150;
    const centerY = 150;
    const total = tasks.length;
    
    return tasks.map((task, index) => {
      const pathData = createPieSlice(index, total, radius, centerX, centerY);
      
      const midPercent = (index + 0.5) / total;
      const midAngle = midPercent * 2 * Math.PI - Math.PI / 2;
      const textRadius = radius * 0.65;
      const textX = centerX + textRadius * Math.cos(midAngle);
      const textY = centerY + textRadius * Math.sin(midAngle);
      
      const textRotation = midAngle * 180 / Math.PI + 90;
      
      return (
        <g key={task.id}>
          <path
            d={pathData}
            fill={WHEEL_COLORS[index % WHEEL_COLORS.length]}
            stroke="white"
            strokeWidth="2"
          />
          <text
            x={textX}
            y={textY}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="white"
            fontSize="12"
            fontWeight="600"
            transform={`rotate(${textRotation}, ${textX}, ${textY})`}
          >
            {task.name.length > 6 ? task.name.substring(0, 6) + '...' : task.name}
          </text>
        </g>
      );
    });
  };

  return (
    <div className="task-wheel">
      <div className="wheel-container">
        <h2 className="section-title">任务大转盘</h2>
        
        {message && (
          <div className={`wheel-message ${message.includes('完成') ? 'success' : message.includes('失败') ? 'error' : 'warning'}`}>
            {message}
          </div>
        )}
        
        {countdown === null && (
          <>
            <div className="wheel-wrapper">
              <div className="pointer">
                <div className="pointer-triangle"></div>
              </div>
              
              <div 
                className="wheel"
                style={{ 
                  transform: `rotate(${rotation}deg)`,
                  transition: isSpinning ? 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)' : 'none'
                }}
              >
                <svg viewBox="0 0 300 300" width="300" height="300">
                  <circle cx="150" cy="150" r="150" fill="white" stroke="#667eea" strokeWidth="4" />
                  {getWheelSegments()}
                  <circle cx="150" cy="150" r="30" fill="#667eea" />
                  <circle cx="150" cy="150" r="20" fill="white" />
                </svg>
              </div>
            </div>
            
            <button 
              className="spin-btn"
              onClick={startSpin}
              disabled={isSpinning || tasks.length === 0}
            >
              {isSpinning ? '转动中...' : '开始转动'}
            </button>
            
            {tasks.length === 0 && (
              <p className="no-tasks-text">没有未开始的任务，请先添加任务</p>
            )}
          </>
        )}
        
        {countdown !== null && currentTask && (
          <div className="countdown-container">
            <div className="current-task">
              <h3>当前任务</h3>
              <p className="task-name">{currentTask.name}</p>
              <p className="task-duration">原定时长：{currentTask.duration} 分钟</p>
            </div>
            
            <div className="countdown">
              <div className="countdown-time">{formatTime(countdown)}</div>
              <div className="countdown-label">剩余时间</div>
            </div>
            
            <button 
              className="complete-btn"
              onClick={handleTaskComplete}
            >
              任务完成！
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskWheel;
