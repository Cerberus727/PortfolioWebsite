import React from 'react';
import Aurora from './Aurora';

/**
 * AuroraBackground - Premium Cinematic Version
 * --------
 * Provides a full-viewport animated Aurora (WebGL) background
 * with properly layered content, vignette effect, and refined color grading.
 */
const AuroraBackground = ({
  children,
  colorStops = ['#00e5ff', '#8b5cf6', '#2563eb'], // desaturated palette
  blend = 0.6,        // subtle aurora influence
  amplitude = 1.2,    // refined visibility
  speed = 0.4,        // slow, ambient motion
  className = '',
  wrapperClassName = '',
}) => {
  return (
    <div
      className={`relative w-full min-h-screen overflow-hidden ${wrapperClassName}`}
    >
      {/* Aurora Canvas Background */}
      <div className="absolute inset-0 h-screen w-full z-0">
        <Aurora
          colorStops={colorStops}
          blend={blend}
          amplitude={amplitude}
          speed={speed}
        />
      </div>

      {/* Vignette overlay - subtle darkening at edges for focus */}
      <div className="absolute inset-0 z-10 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, transparent 0%, rgba(7, 9, 15, 0.3) 100%)'
      }} />

      {/* Dark overlay - ensures text readability while preserving aurora glow */}
      <div className="absolute inset-0 z-10 bg-black/25 pointer-events-none" />

      {/* Foreground Content */}
      <div className={`relative z-20 w-full ${className}`}>
        {children}
      </div>
    </div>
  );
};

export default AuroraBackground;
