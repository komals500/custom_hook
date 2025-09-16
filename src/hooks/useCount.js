import { useState, useEffect, useCallback } from 'react';

const useCount = (initialValue = 0, interval = 1000) => {
  const [count, setCount] = useState(initialValue);
  const [isRunning, setIsRunning] = useState(false);

  const start = useCallback(() => {
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setCount(initialValue);
    setIsRunning(false);
  }, [initialValue]);

  const increment = useCallback(() => {
    setCount(prevCount => prevCount + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount(prevCount => prevCount - 1);
  }, []);

  useEffect(() => {
    let timerId = null;

    if (isRunning && count < 10) {
      timerId = setTimeout(() => {
        setCount(prevCount => prevCount + 1);
      }, interval);
    } else if (count >= 10) {
      setIsRunning(false);
    }

    return () => {
      if (timerId) {
        clearTimeout(timerId);
      }
    };
  }, [isRunning, count, interval]);

  return {
    count,
    isRunning,
    start,
    pause,
    reset,
    increment,
    decrement
  };
};

export default useCount;