import { useEffect, useRef, useState } from 'react';

interface CounterAnimationProps {
  end: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

export function CounterAnimation({ end, duration = 1500, suffix = '', className = '' }: CounterAnimationProps) {
  const [count, setCount] = useState<string>("0");
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    console.log('CounterAnimation: Setting up observer for', end);
    const observer = new IntersectionObserver(
      ([entry]) => {
        console.log('CounterAnimation: Intersection observed', entry.isIntersecting, 'for', end);
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          console.log('CounterAnimation: Starting animation for', end);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible, end]);

  useEffect(() => {
    if (!isVisible) return;
    
    console.log('CounterAnimation: Animation started for', end);
    let startTime: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Easing out function
      const easeOut = 1 - Math.pow(1 - progress, 3);
      // Se end è decimale, mostro un decimale, altrimenti intero
      let currentCount: number | string;
      if (Number.isInteger(end)) {
        currentCount = Math.floor(end * easeOut).toString();
      } else {
        currentCount = (end * easeOut).toFixed(1);
      }
      setCount(currentCount);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        console.log('CounterAnimation: Animation completed for', end);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span ref={counterRef} className={className}>
      {count}{suffix}
    </span>
  );
}