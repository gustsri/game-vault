import React from 'react';

const LoadingAnimation: React.FC = () => {
  return (
    <div className="body-container flex justify-center items-center min-h-screen w-full bg-black text-black  font-montserrat overflow-hidden radial-gradient-bg"> {/* ✅ text-white */}
      <div className="flex justify-center items-center w-full max-w-lg text-black  text-white relative mx-auto mb-0 px-8"> {/* ✅ text-white */}
        {/* Loading Container */}
        <div className="w-full max-w-[520px] text-center text-black  relative mx-0 my-8 before:content-[''] before:absolute before:w-full before:h-[3px] before:bg-black before:bottom-0 before:left-0 before:rounded-full before:animate-moving-line">
          {/* Loading Text */}
          <div className="loading-text flex justify-evenly mb-8 text-5xl md:text-7xl font-montserrat tracking-[.1em]">
            <span className="animate-move-letters delay-[0.1s]">L</span>
            <span className="animate-move-letters delay-[0.2s]">O</span>
            <span className="animate-move-letters delay-[0.3s]">A</span>
            <span className="animate-move-letters delay-[0.4s]">D</span>
            <span className="animate-move-letters delay-[0.5s]">I</span>
            <span className="animate-move-letters delay-[0.6s]">N</span>
            <span className="animate-move-letters delay-[0.7s]">G</span>
            <span className="animate-move-letters delay-[0.8s]">.</span>
            <span className="animate-move-letters delay-[0.9s]">.</span>
            <span className="animate-move-letters delay-[1s]">.</span> {/* ✅ delay-[1s] */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;