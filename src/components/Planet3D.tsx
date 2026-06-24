import React, { useEffect, useState } from 'react';

interface Planet3DProps {
  planet: {
    name: string;
    color: string;
    gradientFrom: string;
    gradientTo: string;
  };
  isActive: boolean;
  transitionDirection?: 'left' | 'right' | 'none';
  size?: 'sm' | 'md' | 'lg';
}

const planetGradients = {
  Mercury: "radial-gradient(circle at 50% 50%, #d1d5db 0%, #9ca3af 50%, #4b5563 100%)",
  Venus: "linear-gradient(135deg, #fef08a 0%, #facc15 40%, #ea580c 100%)",
  Earth: "radial-gradient(circle at 40% 40%, #22c55e 0%, #3b82f6 40%, #1d4ed8 100%)",
  Mars: "radial-gradient(circle at 50% 50%, #ef4444 0%, #b91c1c 60%, #7f1d1d 100%)",
  Jupiter: "linear-gradient(160deg, #f97316 0%, #d97706 20%, #fcd34d 40%, #ea580c 60%, #b45309 80%, #f97316 100%)",
  Saturn: "linear-gradient(160deg, #fde047 0%, #fbbf24 30%, #f59e0b 60%, #fde047 100%)",
  Uranus: "linear-gradient(90deg, #67e8f9 0%, #22d3ee 50%, #06b6d4 100%)",
  Neptune: "radial-gradient(circle at 60% 60%, #3b82f6 0%, #2563eb 40%, #1e3a8a 100%)"
};

export function Planet3D({ planet, isActive, transitionDirection = 'none', size = 'lg' }: Planet3DProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => setIsVisible(true), 100);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isActive]);

  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64'
  };

  const getTransitionClasses = () => {
    if (!isActive) {
      if (transitionDirection === 'left') return 'translate-x-[-100vw] opacity-0';
      if (transitionDirection === 'right') return 'translate-x-[100vw] opacity-0';
      return 'scale-50 opacity-0';
    }
    return isVisible ? 'translate-x-0 opacity-100 scale-100' : 'scale-95 opacity-0';
  };

  const planetGradient = planetGradients[planet.name as keyof typeof planetGradients] || "linear-gradient(45deg, #9ca3af, #4b5563)";

  return (
    <div className="relative perspective-1000">
      <div
        className={`
          ${sizeClasses[size]} mx-auto rounded-full relative transform-gpu transition-all duration-1000 ease-out
          ${getTransitionClasses()}
          animate-[planet-rotate_20s_linear_infinite]
        `}
        style={{
          background: `
            radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), transparent 50%),
            radial-gradient(circle at 70% 70%, rgba(0,0,0,0.4), transparent 50%),
            ${planetGradient}
          `,
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay, multiply, normal',
          boxShadow: `
            inset -20px -20px 40px rgba(0,0,0,0.6),
            inset 20px 20px 40px rgba(255,255,255,0.1),
            0 0 60px rgba(${planet.name === 'Mercury' ? '156, 163, 175' :
                       planet.name === 'Venus' ? '234, 179, 8' :
                       planet.name === 'Earth' ? '59, 130, 246' :
                       planet.name === 'Mars' ? '239, 68, 68' : 
                       planet.name === 'Jupiter' ? '249, 115, 22' :
                       planet.name === 'Saturn' ? '250, 204, 21' :
                       planet.name === 'Uranus' ? '34, 211, 238' :
                       planet.name === 'Neptune' ? '37, 99, 235' :
                       '156, 163, 175'}, 0.4)
          `
        }}
      >
        {/* Atmospheric glow */}
        <div 
          className="absolute inset-0 rounded-full animate-pulse"
          style={{
            background: `radial-gradient(circle, transparent 70%, ${
              planet.name === 'Mercury' ? 'rgba(156, 163, 175, 0.3)' :
              planet.name === 'Venus' ? 'rgba(234, 179, 8, 0.3)' :
              planet.name === 'Earth' ? 'rgba(59, 130, 246, 0.3)' :
              planet.name === 'Mars' ? 'rgba(239, 68, 68, 0.3)' :
              planet.name === 'Jupiter' ? 'rgba(249, 115, 22, 0.3)' :
              planet.name === 'Saturn' ? 'rgba(250, 204, 21, 0.3)' :
              planet.name === 'Uranus' ? 'rgba(34, 211, 238, 0.3)' :
              planet.name === 'Neptune' ? 'rgba(37, 99, 235, 0.3)' :
              'rgba(156, 163, 175, 0.3)'
            } 100%)`,
            transform: 'scale(1.2)',
          }}
        />

        {/* Surface texture overlay */}
        <div 
          className="absolute inset-0 rounded-full opacity-60"
          style={{
            background: `
              radial-gradient(ellipse at 25% 25%, transparent 30%, rgba(0,0,0,0.3) 70%),
              radial-gradient(ellipse at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 40%)
            `
          }}
        />

        {/* Highlight */}
        <div 
          className="absolute top-4 left-4 w-8 h-8 rounded-full opacity-40"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)'
          }}
        />

        {/* Saturn's rings */}
        {planet.name === 'Saturn' && (
          <>
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-4 opacity-80 animate-[ring-rotate_15s_linear_infinite]"
              style={{
                width: `${size === 'lg' ? '120%' : size === 'md' ? '115%' : '110%'}`,
                height: '30%',
                borderColor: 'rgba(250, 204, 21, 0.6)',
                borderTopColor: 'transparent',
                borderBottomColor: 'transparent',
              }}
            />
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 opacity-60 animate-[ring-rotate_18s_linear_infinite]"
              style={{
                width: `${size === 'lg' ? '140%' : size === 'md' ? '135%' : '130%'}`,
                height: '20%',
                borderColor: 'rgba(250, 204, 21, 0.4)',
                borderTopColor: 'transparent',
                borderBottomColor: 'transparent',
              }}
            />
          </>
        )}

        {/* Uranus's tilted rings */}
        {planet.name === 'Uranus' && (
          <>
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 opacity-60 animate-[ring-rotate_20s_linear_infinite]"
              style={{
                width: `${size === 'lg' ? '110%' : size === 'md' ? '108%' : '105%'}`,
                height: '80%',
                borderColor: 'rgba(34, 211, 238, 0.4)',
                borderLeftColor: 'transparent',
                borderRightColor: 'transparent',
                transform: 'translate(-50%, -50%) rotateZ(85deg)',
              }}
            />
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-1 opacity-40 animate-[ring-rotate_22s_linear_infinite]"
              style={{
                width: `${size === 'lg' ? '125%' : size === 'md' ? '120%' : '115%'}`,
                height: '85%',
                borderColor: 'rgba(34, 211, 238, 0.3)',
                borderLeftColor: 'transparent',
                borderRightColor: 'transparent',
                transform: 'translate(-50%, -50%) rotateZ(85deg)',
              }}
            />
          </>
        )}
      </div>

      {/* Add keyframes for animations */}
      <style>{`
        @keyframes planet-rotate {
          from { background-position-x: 0px; }
          to { background-position-x: 300px; }
        }
        
        @keyframes ring-rotate {
          from { transform: translate(-50%, -50%) rotateZ(0deg); }
          to { transform: translate(-50%, -50%) rotateZ(360deg); }
        }
        
        .perspective-1000 {
          perspective: 1000px;
        }
        
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px);
          }
          50% { 
            transform: translateY(-8px);
          }
        }
      `}</style>
    </div>
  );
}