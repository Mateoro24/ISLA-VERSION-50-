import React, { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentTip, setCurrentTip] = useState(0);

  const loadingTips = [
    "Preparando las sillas de playa Habbo...",
    "Colocando parasoles de verano...",
    "Inflando los flotadores de la piscina...",
    "Montando las sombrillas rayadas...",
    "Organizando los muebles de playa...",
    "Activando el modo verano Habbo..."
  ];

  useEffect(() => {
    const duration = 5000; // 5 seconds
    const interval = 50; // Update every 50ms
    const increment = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + increment;
        if (newProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => onLoadingComplete(), 200);
          return 100;
        }
        return newProgress;
      });
    }, interval);

    // Change tips every 800ms
    const tipTimer = setInterval(() => {
      setCurrentTip(prev => (prev + 1) % loadingTips.length);
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(tipTimer);
    };
  }, [onLoadingComplete]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        backgroundImage: `url('/assets/FONDO PANTALLA DE CARGA.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        imageRendering: 'pixelated'
      }}
    >
      {/* Surfing animations */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large surfer sticker - positioned strategically on the upper right area */}
        <div className="absolute top-16 right-16 animate-bounce" style={{ animationDelay: '0.5s', imageRendering: 'pixelated' }}>
          <img 
            src="/assets/STICKER SURFER.gif" 
            alt="Surfer" 
            style={{ 
              imageRendering: 'pixelated',
              filter: 'drop-shadow(4px 4px 8px rgba(0,0,0,0.3))'
            }} 
          />
        </div>
        
        {/* Small surfing animation positioned near center-left */}
        <div className="absolute top-1/3 left-16 animate-pulse" style={{ animationDelay: '1s', imageRendering: 'pixelated' }}>
          <img 
            src="/assets/surfista mini gif.gif" 
            alt="Mini Surfer" 
            style={{ 
              imageRendering: 'pixelated',
              filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
            }} 
          />
        </div>
      </div>

      {/* Main loading card with wooden background - no border */}
      <div 
        className="relative z-10 text-center w-full mx-4 flex flex-col justify-center"
        style={{
          backgroundImage: `url('/assets/FONDO DE LA PANTALLA.png')`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderRadius: '0px',
          imageRendering: 'pixelated',
          maxWidth: '600px',
          minHeight: '400px',
          aspectRatio: '16/10'
        }}
      >
        {/* Title area without background */}
        <div 
          style={{
            padding: '30px 20px 20px 20px',
            borderRadius: '0px'
          }}
        >
          <div className="flex justify-center mb-4">
            <img 
              src="/assets/titulo del juego.png"
              alt="LA ISLA - Título del juego"
              className="max-h-16 object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        </div>
        
        <div className="px-12 pb-12 space-y-6">

          
          {/* Beach-themed progress bar - perfectly integrated with wooden background */}
          <div className="relative">
            {/* Progress bar container that looks carved into the wood */}
            <div className="relative mx-auto max-w-80">
              <div 
                className="h-10 relative overflow-hidden rounded-full"
                style={{ 
                  background: 'linear-gradient(180deg, #5D4037 0%, #6D4C41 20%, #5D4037 40%, #4E342E 60%, #5D4037 80%, #6D4C41 100%)',
                  border: '3px solid #3E2723',
                  imageRendering: 'pixelated',
                  boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.6), inset 0 -2px 4px rgba(139,69,19,0.3), 0 2px 8px rgba(0,0,0,0.3)'
                }}
              >
                {/* Progress fill with tropical sunset colors */}
                <div 
                  className="h-full transition-all duration-500 ease-out rounded-full relative" 
                  style={{ 
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #FFD54F 0%, #FFB74D 25%, #FF8A65 50%, #FF7043 75%, #FF5722 100%)',
                    imageRendering: 'pixelated',
                    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -1px 2px rgba(0,0,0,0.2), 0 0 8px rgba(255,87,34,0.4)'
                  }}
                >
                  {/* Animated shine effect */}
                  <div 
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: progress > 0 ? 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)' : 'none',
                      animation: progress > 0 ? 'shine 2s infinite' : 'none'
                    }}
                  ></div>
                </div>
              </div>
              
              {/* Cute surfer character floating beside the bar */}
              <div 
                className="absolute -right-12 top-1/2 transform -translate-y-1/2"
                style={{
                  animation: 'float 3s ease-in-out infinite'
                }}
              >
                <img 
                  src="/assets/surfista mini gif.gif" 
                  alt="Loading Surfer" 
                  className="w-10 h-10"
                  style={{ 
                    imageRendering: 'pixelated',
                    filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
                  }} 
                />
              </div>
            </div>
            
            {/* Progress text with better styling */}
            <div className="text-center mt-4">
              <div 
                className="inline-block px-4 py-2 rounded-lg"
                style={{
                  background: 'rgba(139,69,19,0.8)',
                  border: '2px solid #8D6E63',
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2), 0 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                <div className="text-white pixel-text font-bold text-lg pixel-scale-100" style={{ 
                  textShadow: '2px 2px 0px #000000',
                  letterSpacing: '1px'
                }}>
                  CARGANDO... {Math.round(progress)}%
                </div>
              </div>
            </div>
          </div>
          
          {/* Loading tip with better integration */}
          <div className="text-center">
            <div 
              className="inline-block px-6 py-3 rounded-lg max-w-80"
              style={{
                background: 'rgba(101,67,33,0.9)',
                border: '2px solid #5D4037',
                boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.1), 0 2px 6px rgba(0,0,0,0.4)'
              }}
            >
              <div 
                className="text-amber-100 font-medium text-sm pixel-text pixel-scale-100"
                style={{ 
                  textShadow: '1px 1px 0px #000000',
                  letterSpacing: '0.5px'
                }}
              >
                {loadingTips[currentTip]}
              </div>
            </div>
          </div>
          

        </div>
      </div>
    </div>
  );
}