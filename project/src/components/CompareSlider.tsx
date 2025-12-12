import { useRef, useState, useEffect } from 'react';

interface CompareSliderProps {
  leftImage: string;
  rightImage: string;
  sliderLineColor?: string;
  sliderLineWidth?: number;
  handleSize?: number;
}

export default function CompareSlider({
  leftImage,
  rightImage,
  sliderLineColor = '#DC2626',
  sliderLineWidth = 4,
  handleSize = 50,
}: CompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isActive || !containerRef.current) return;
      handleMove(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isActive || !containerRef.current) return;
      handleMove(e.touches[0].clientX);
    };

    const handleMove = (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const newPosition = ((clientX - rect.left) / rect.width) * 100;
      setPosition(Math.max(0, Math.min(100, newPosition)));
    };

    const handleEnd = () => {
      setIsActive(false);
    };

    if (isActive) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchend', handleEnd);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('mouseup', handleEnd);
        window.removeEventListener('touchend', handleEnd);
      };
    }
  }, [isActive]);

  const handleMouseDown = () => setIsActive(true);
  const handleTouchStart = () => setIsActive(true);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden bg-black rounded-2xl cursor-col-resize select-none"
      style={{ aspectRatio: '16 / 9' }}
    >
      <img
        src={rightImage}
        alt="After"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={leftImage}
          alt="Before"
          className="w-full h-full object-cover"
          style={{ width: `${(100 / position) * 100}%` }}
        />
      </div>

      <div
        className="absolute top-0 bottom-0 w-1 transition-opacity"
        style={{
          left: `${position}%`,
          backgroundColor: sliderLineColor,
          width: `${sliderLineWidth}px`,
          marginLeft: `-${sliderLineWidth / 2}px`,
        }}
      />

      <div
        className="absolute top-1/2 transform -translate-y-1/2 bg-white rounded-full shadow-lg transition-opacity hover:shadow-xl flex items-center justify-center"
        style={{
          left: `${position}%`,
          width: `${handleSize}px`,
          height: `${handleSize}px`,
          marginLeft: `-${handleSize / 2}px`,
          backgroundColor: 'white',
          cursor: 'grab',
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div className="flex gap-1">
          <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
            <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
          <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 19l7-7-7-7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
