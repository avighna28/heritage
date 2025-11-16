import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import LiquidEther from './LiquidEther'; // correct path adjust karo

export default function LiquidBackgroundWrapper({ children }) {
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { autoAlpha: 0, y: 50 },
        { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power2.out', delay: 0.3 }
      );
    }
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden text-[#EFE6DD]">
      {/* Liquid Ether background */}
      <LiquidEther
        colors={['#5227FF', '#FF9FFC', '#B19EEF']}
        mouseForce={20}
        cursorSize={100}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.5}
        autoIntensity={2.2}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0
        }}
      />

      {/* Optional semi-transparent overlay */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Content container */}
      <div
        ref={contentRef}
        className="relative z-20 max-w-6xl mx-auto p-6 flex flex-col justify-center min-h-screen"
      >
        {children}
      </div>
    </div>
  );
}
