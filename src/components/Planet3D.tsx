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

const planetTextures = {
  Mercury: "https://images.unsplash.com/photo-1649796877686-847d6bdeea6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdyYXklMjByb2NrJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTcyMDQ2NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  Venus: "https://images.unsplash.com/photo-1702367424127-350c84765f8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHllbGxvdyUyMGNsb3VkJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTcyMDQ2Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  Earth: "https://images.unsplash.com/photo-1756149701711-d53da2997c6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGJsdWUlMjB3YXRlciUyMHRleHR1cmV8ZW58MXx8fHwxNzU3MjA0NjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  Mars: "https://images.unsplash.com/photo-1671494685095-68b5c92963e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHJlZCUyMHRleHR1cmUlMjBzdXJmYWNlfGVufDF8fHx8MTc1NzIwNDY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  Jupiter: "https://images.unsplash.com/photo-1741704751482-f5b862e86ba8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG9yYW5nZSUyMHN3aXJsJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTcyMDQ2NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  Saturn: "https://images.unsplash.com/photo-1576792229794-c0a357af4e9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdvbGRlbiUyMHllbGxvdyUyMHRleHR1cmV8ZW58MXx8fHwxNzU3MjA0NjcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  Uranus: "https://images.unsplash.com/photo-1656699732481-d9b3210fd9c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGljZSUyMGJsdWUlMjB0ZXh0dXJlfGVufDF8fHx8MTc1NzIwNDY3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  Neptune: "https://images.unsplash.com/photo-1661027983364-c4d90671b1d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlZXAlMjBibHVlJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTcyMDQ2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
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

  const planetTexture = planetTextures[planet.name as keyof typeof planetTextures];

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
            ${planetTexture ? `url(${planetTexture})` : `linear-gradient(45deg, ${planet.gradientFrom.replace('from-', '')}, ${planet.gradientTo.replace('to-', '')})`}
          `,
          backgroundSize: planetTexture ? 'cover' : 'auto',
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