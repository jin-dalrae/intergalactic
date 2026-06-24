import React from 'react';

interface CosmicBackgroundProps {
  children: React.ReactNode;
  intensity?: 'subtle' | 'medium' | 'intense';
}

export function CosmicBackground({ children, intensity = 'medium' }: CosmicBackgroundProps) {
  const getParticleCount = () => {
    switch (intensity) {
      case 'subtle': return 15;
      case 'medium': return 25;
      case 'intense': return 40;
      default: return 25;
    }
  };

  const getAnimationSpeed = () => {
    switch (intensity) {
      case 'subtle': return '8s';
      case 'medium': return '6s';
      case 'intense': return '4s';
      default: return '6s';
    }
  };

  const particleCount = getParticleCount();
  const animationSpeed = getAnimationSpeed();

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Starfield */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: particleCount }).map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          >
            <div 
              className="bg-white rounded-full"
              style={{
                width: `${1 + Math.random() * 2}px`,
                height: `${1 + Math.random() * 2}px`,
                opacity: 0.3 + Math.random() * 0.7,
              }}
            />
          </div>
        ))}
        
        {/* Floating cosmic particles */}
        {Array.from({ length: Math.floor(particleCount / 3) }).map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${3 + Math.random() * 4}px`,
              height: `${3 + Math.random() * 4}px`,
              backgroundColor: [
                '#60A5FA', // blue
                '#A855F7', // purple
                '#EC4899', // pink
                '#10B981', // emerald
                '#F59E0B', // amber
                '#EF4444'  // red
              ][Math.floor(Math.random() * 6)],
              opacity: 0.2 + Math.random() * 0.4,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: animationSpeed,
            }}
          />
        ))}
        
        {/* Shooting stars */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={`shooting-${i}`}
            className="absolute animate-shooting-star"
            style={{
              left: `${Math.random() * 50}%`,
              top: `${10 + Math.random() * 30}%`,
              animationDelay: `${i * 3 + Math.random() * 2}s`,
              animationDuration: '3s',
            }}
          >
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent opacity-60" />
          </div>
        ))}
        
        {/* Nebula clouds */}
        <div className="absolute inset-0">
          <div 
            className="absolute w-96 h-96 rounded-full animate-slow-drift opacity-10"
            style={{
              background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
              left: '10%',
              top: '20%',
              animationDuration: '20s',
              animationDelay: '0s',
            }}
          />
          <div 
            className="absolute w-64 h-64 rounded-full animate-slow-drift opacity-15"
            style={{
              background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)',
              right: '15%',
              top: '40%',
              animationDuration: '25s',
              animationDelay: '5s',
            }}
          />
          <div 
            className="absolute w-80 h-80 rounded-full animate-slow-drift opacity-8"
            style={{
              background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)',
              left: '60%',
              bottom: '20%',
              animationDuration: '30s',
              animationDelay: '10s',
            }}
          />
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}