import { useState } from 'react';
import './StressRelief.scss';

function StressRelief() {
  const [isBeingHit, setIsBeingHit] = useState(false);
  const [hitCount, setHitCount] = useState(0);
  const [message, setMessage] = useState('');

  const messages = [
    '哎呀，疼！',
    '轻点打嘛~',
    '再打我要生气了！',
    '呜呜呜，好委屈...',
    '别打了别打了！',
    '我错了还不行吗？',
    '救命啊！有人打沙包啦！',
    '你的手不疼吗？',
    '继续继续，我能扛！',
    '你是认真的吗？',
  ];

  const handleHit = () => {
    setIsBeingHit(true);
    setHitCount(prev => prev + 1);
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMessage);
    
    setTimeout(() => {
      setIsBeingHit(false);
    }, 300);
    
    setTimeout(() => {
      setMessage('');
    }, 2000);
  };

  const getEmoji = () => {
    if (hitCount === 0) return '😀';
    if (hitCount < 5) return '😊';
    if (hitCount < 10) return '😅';
    if (hitCount < 15) return '😣';
    if (hitCount < 20) return '😫';
    if (hitCount < 25) return '😤';
    if (hitCount < 30) return '😭';
    if (hitCount < 40) return '💀';
    return '⚰️';
  };

  const getStatusText = () => {
    if (hitCount === 0) return '点击我出气吧！';
    if (hitCount < 5) return '感觉还不错~';
    if (hitCount < 10) return '有点疼了...';
    if (hitCount < 15) return '我要报警了！';
    if (hitCount < 20) return '救命啊！';
    if (hitCount < 30) return '我快不行了...';
    if (hitCount < 40) return '我已经...';
    return '你赢了，我凉透了...';
  };

  return (
    <div className="stress-relief">
      <div className="relief-container">
        <h2 className="section-title">出气包</h2>
        
        <div className="status-info">
          <div className="hit-counter">
            <span className="label">被揍次数：</span>
            <span className="count">{hitCount}</span>
          </div>
          <p className="status-text">{getStatusText()}</p>
        </div>
        
        {message && (
          <div className="speech-bubble">
            {message}
          </div>
        )}
        
        <div 
          className={`stress-bag ${isBeingHit ? 'hit' : ''}`}
          onClick={handleHit}
        >
          <div className="bag-face">
            <span className="emoji">{getEmoji()}</span>
          </div>
          <div className="bag-body">
            <div className="bag-stripe"></div>
            <div className="bag-stripe"></div>
            <div className="bag-stripe"></div>
          </div>
          <div className="bag-bottom">
            <div className="bag-knot"></div>
          </div>
        </div>
        
        <p className="instruction">点击沙包出气！越打表情越精彩~</p>
        
        {hitCount > 0 && (
          <button 
            className="reset-btn"
            onClick={() => {
              setHitCount(0);
              setMessage('');
            }}
          >
            重置出气包
          </button>
        )}
      </div>
    </div>
  );
}

export default StressRelief;
