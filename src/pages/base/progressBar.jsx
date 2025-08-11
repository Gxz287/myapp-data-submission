import React, { useRef, useState } from 'react';

const MIN = 0.1;
const MAX = 10;

const ProgressBar = () => {
  const [progress, setProgress] = useState(MIN); // 初始进度0.1
  const barRef = useRef(null);
  const dragging = useRef(false);

  // 进度条三段色：0.1-3.4绿，3.4-6.7黄，6.7-10红
  const barBg = `linear-gradient(to right, #4caf50 0%, #4caf50 33%, #ffeb3b 33%, #ffeb3b 66%, #f44336 66%, #f44336 100%)`;

  // 计算进度（0.1-10）
  const getValue = (e) => {
    const bar = barRef.current;
    const rect = bar.getBoundingClientRect();
    let x = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
    let percent = ((x - rect.left) / rect.width);
    let value = percent * (MAX - MIN) + MIN;
    value = Math.max(MIN, Math.min(MAX, value));
    return value;
  };

  const handleMouseDown = (e) => {
    dragging.current = true;
    setProgress(getValue(e));
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e) => {
    if (dragging.current) {
      setProgress(getValue(e));
    }
  };

  const handleMouseUp = () => {
    dragging.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  const handleBarClick = (e) => {
    setProgress(getValue(e));
  };

  // 支持移动端
  const handleTouchStart = (e) => {
    dragging.current = true;
    setProgress(getValue(e));
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);
  };
  const handleTouchMove = (e) => {
    if (dragging.current) {
      setProgress(getValue(e));
    }
  };
  const handleTouchEnd = () => {
    dragging.current = false;
    document.removeEventListener('touchmove', handleTouchMove);
    document.removeEventListener('touchend', handleTouchEnd);
  };

  // 小球位置百分比
  const percent = ((progress - MIN) / (MAX - MIN)) * 100;

  return (
    <div style={{ width: 400, margin: '40px auto' }}>
      <div style={{ marginBottom: 10, textAlign: 'center' }}>{progress.toFixed(2)}</div>
      <div
        ref={barRef}
        style={{
          position: 'relative',
          height: 16,
          background: barBg,
          borderRadius: 8,
          cursor: 'pointer',
          userSelect: 'none',
        }}
        onClick={handleBarClick}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* 拖动圆点 */}
        <div
          style={{
            position: 'absolute',
            left: `calc(${percent}% - 10px)`,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 20,
            height: 20,
            background: '#fff',
            border: '2px solid #1976d2',
            borderRadius: '50%',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            cursor: 'pointer',
            zIndex: 10,
            transition: dragging.current ? 'none' : 'left 0.2s',
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
