
import React, { useState, useRef, useEffect } from 'react';

interface ResultDisplayProps {
  original: string;
  staged: string | null;
  isLoading: boolean;
  onDownload: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ original, staged, isLoading, onDownload }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  // Update container width for the clipped image alignment
  const updateWidth = () => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
    }
  };

  useEffect(() => {
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [staged, isLoading]);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  const startDragging = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    isDragging.current = true;
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  // Quick toggle feature: clicking the image area (not the handle) jumps the slider
  const handleContainerClick = (e: React.MouseEvent) => {
    if (isDragging.current) return;
    // If user clicks, toggle between 0, 50, and 100 for quick review
    if (sliderPosition > 80) setSliderPosition(0);
    else if (sliderPosition < 20) setSliderPosition(50);
    else setSliderPosition(100);
  };

  useEffect(() => {
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('touchend', stopDragging);
    return () => {
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchend', stopDragging);
    };
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
      <div 
        ref={containerRef}
        className="relative aspect-video bg-gray-50 select-none overflow-hidden touch-none group cursor-pointer"
        onMouseMove={handleMove}
        onTouchMove={handleMove}
        onClick={handleContainerClick}
      >
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 z-40 bg-white/80 backdrop-blur-md">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <div className="text-center">
              <p className="text-gray-900 font-bold text-xl">Staging your masterpiece</p>
              <p className="text-gray-500 text-sm">Our AI is placing furniture and matching lighting...</p>
            </div>
          </div>
        ) : staged ? (
          <>
            {/* Staged Image (Bottom layer) */}
            <img 
              src={staged} 
              alt="Staged Room" 
              className="absolute inset-0 w-full h-full object-contain bg-gray-50"
              draggable={false}
            />
            
            {/* Original Image (Top layer, clipped) */}
            <div 
              className="absolute inset-0 h-full overflow-hidden border-r border-white/50 z-10"
              style={{ width: `${sliderPosition}%`, transition: isDragging.current ? 'none' : 'width 0.3s ease-out' }}
            >
              <div style={{ width: containerWidth, height: '100%' }}>
                <img 
                  src={original} 
                  alt="Original Room" 
                  className="w-full h-full object-contain"
                  draggable={false}
                />
              </div>
              <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-md text-white text-[10px] px-3 py-1.5 rounded-full uppercase font-bold tracking-[0.2em] shadow-sm">
                Before
              </div>
            </div>

            <div className="absolute top-6 right-6 bg-blue-600/80 backdrop-blur-md text-white text-[10px] px-3 py-1.5 rounded-full uppercase font-bold tracking-[0.2em] shadow-sm z-20">
              After
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 z-30 cursor-ew-resize"
              style={{ 
                left: `${sliderPosition}%`, 
                transition: isDragging.current ? 'none' : 'left 0.3s ease-out'
              }}
              onMouseDown={startDragging}
              onTouchStart={startDragging}
            >
              <div className="h-full w-[2px] bg-white/80 shadow-[0_0_10px_rgba(0,0,0,0.2)] flex items-center justify-center -translate-x-1/2">
                <div className="w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center border-4 border-white/20 group-hover:scale-110 transition-transform active:scale-95">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M8 9l-3 3m0 0l3 3m-3-3h14m-3-3l3 3m0 0l-3 3" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Instruction overlay - fades out after interaction */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <span className="bg-black/60 backdrop-blur-md text-white text-[11px] px-4 py-2 rounded-full font-medium">
                Drag slider or tap image to compare
              </span>
            </div>

            {/* Download Button */}
            <div className="absolute bottom-6 right-6 z-30">
              <button
                onClick={(e) => { e.stopPropagation(); onDownload(); }}
                className="bg-white hover:bg-gray-50 text-gray-900 px-6 py-2.5 rounded-xl text-sm font-bold shadow-2xl transition-all active:scale-95 flex items-center space-x-2 border border-gray-100"
              >
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Save Property Asset</span>
              </button>
            </div>
          </>
        ) : (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-12">
             <img src={original} alt="Original room" className="absolute inset-0 w-full h-full object-contain opacity-30 blur-[2px]" />
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white/80"></div>
             <div className="relative z-10 text-center space-y-4">
                <div className="inline-flex p-4 bg-blue-50 rounded-2xl text-blue-600 mb-2">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Photo Uploaded Successfully</h3>
                <p className="text-gray-600 max-w-sm">Now select a staging style above and hit "Start Staging" to virtually decorate your space.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
