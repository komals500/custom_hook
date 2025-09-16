import React from 'react';
import useCount from '../hooks/useCount';
import './Counter.css';

const Counter = () => {
  const { count, isRunning, start, pause, reset, increment, decrement } = useCount(0, 1000);

  return (
    <div className="counter-container">
      <h1>10-Second Counter</h1>
      
      <div className="counter-display">
        <span className={count >= 10 ? 'counter-complete' : ''}>
          {count}
        </span>
        <span className="counter-label">seconds</span>
      </div>

      <div className="counter-controls">
        {!isRunning && count < 10 && (
          <button onClick={start} className="btn btn-start">
            Start
          </button>
        )}
        
        {isRunning && (
          <button onClick={pause} className="btn btn-pause">
            Pause
          </button>
        )}
        
        <button onClick={reset} className="btn btn-reset">
          Reset
        </button>
        
        {count < 10 && (
          <>
            <button onClick={increment} className="btn btn-increment" disabled={isRunning}>
              +1
            </button>
            <button onClick={decrement} className="btn btn-decrement" disabled={isRunning}>
              -1
            </button>
          </>
        )}
      </div>

      <div className="counter-status">
        <p>Status: {isRunning ? 'Running' : count >= 10 ? 'Completed!' : 'Paused'}</p>
        {count >= 10 && (
          <p className="completion-message">🎉 Counter reached 10 seconds!</p>
        )}
      </div>
    </div>
  );
};

export default Counter;