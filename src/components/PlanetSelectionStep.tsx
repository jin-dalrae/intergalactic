import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { ChevronLeft, ChevronRight, Globe, MapPin, ArrowRight, Calendar, Zap, Thermometer } from 'lucide-react';
import { Planet3D } from './Planet3D';

interface PlanetSelectionStepProps {
  planets: any[];
  currentPlanetIndex: number;
  setCurrentPlanetIndex: React.Dispatch<React.SetStateAction<number>>;
  selectedPlanet: string;
  setSelectedPlanet: React.Dispatch<React.SetStateAction<string>>;
  selectedTimeZone: { name: string; offset: number; longitude: number } | null;
  setSelectedTimeZone: React.Dispatch<React.SetStateAction<{ name: string; offset: number; longitude: number } | null>>;
  transitionDirection: 'left' | 'right' | 'none';
  setTransitionDirection: React.Dispatch<React.SetStateAction<'left' | 'right' | 'none'>>;
  onProceed: () => void;
  calculateLocalTime: (offset: number) => string;
}

export function PlanetSelectionStep({
  planets,
  currentPlanetIndex,
  setCurrentPlanetIndex,
  selectedPlanet,
  setSelectedPlanet,
  selectedTimeZone,
  setSelectedTimeZone,
  transitionDirection,
  setTransitionDirection,
  onProceed,
  calculateLocalTime
}: PlanetSelectionStepProps) {

  const nextPlanet = () => {
    setTransitionDirection('right');
    setTimeout(() => {
      setCurrentPlanetIndex((prev) => (prev + 1) % planets.length);
      setTransitionDirection('none');
    }, 200);
  };

  const prevPlanet = () => {
    setTransitionDirection('left');
    setTimeout(() => {
      setCurrentPlanetIndex((prev) => (prev - 1 + planets.length) % planets.length);
      setTransitionDirection('none');
    }, 200);
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        prevPlanet();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        nextPlanet();
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (selectedPlanet !== planets[currentPlanetIndex].name) {
          selectCurrentPlanet();
        } else if (selectedTimeZone) {
          onProceed();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentPlanetIndex, selectedPlanet, selectedTimeZone, onProceed]);

  const selectCurrentPlanet = () => {
    const planet = planets[currentPlanetIndex];
    setSelectedPlanet(planet.name);
    setSelectedTimeZone(planet.timeZones[0]); // Auto-select first timezone

    // We do not auto-advance to allow the user to select a specific timezone.
    // The user can press Continue or Enter to proceed.
  };

  const currentPlanet = planets[currentPlanetIndex];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-white relative">
      {/* Subtle animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-white rounded-full animate-pulse opacity-60" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-purple-300 rounded-full animate-pulse opacity-40" />
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-blue-300 rounded-full animate-pulse opacity-50" />
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-pink-300 rounded-full animate-pulse opacity-30" />
      </div>

      <div className="w-full max-w-4xl mx-auto relative z-10 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl mb-2 bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
            Choose Your Home World
          </h1>
          <p className="text-purple-200 mb-2">Discover the perfect planet for your cosmic journey</p>
          <p className="text-gray-400 text-sm">Use arrow keys or click to navigate • Press Enter to select</p>
        </div>

        {/* Planet Navigation */}
        <div className="flex items-center justify-center gap-8 mb-8">
          <Button
            onClick={prevPlanet}
            variant="outline"
            size="lg"
            className="bg-black/40 border-purple-500/30 hover:bg-purple-500/20 text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <div className="text-center">
            <p className="text-gray-400 text-sm mb-2">{currentPlanetIndex + 1} of {planets.length}</p>
            <div className="flex gap-2 justify-center">
              {planets.map((planet, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (index !== currentPlanetIndex) {
                      setTransitionDirection(index > currentPlanetIndex ? 'right' : 'left');
                      setTimeout(() => {
                        setCurrentPlanetIndex(index);
                        setTransitionDirection('none');
                      }, 200);
                    }
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                    index === currentPlanetIndex
                      ? `${planet.color} shadow-lg`
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>

          <Button
            onClick={nextPlanet}
            variant="outline"
            size="lg"
            className="bg-black/40 border-purple-500/30 hover:bg-purple-500/20 text-white hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>

        {/* Planet Details Card */}
        <Card className="bg-black/40 backdrop-blur-sm border-purple-500/30 mb-8 animate-[float_6s_ease-in-out_infinite] hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Planet Visual */}
              <div className="text-center">
                <div className="mb-6 relative">
                  {planets.map((planet, index) => (
                    <div
                      key={planet.name}
                      className={`absolute inset-0 flex justify-center ${
                        index === currentPlanetIndex ? 'z-10' : 'z-0'
                      }`}
                    >
                      <Planet3D
                        planet={planet}
                        isActive={index === currentPlanetIndex}
                        transitionDirection={
                          index === currentPlanetIndex ? transitionDirection :
                          index < currentPlanetIndex ? 'left' : 'right'
                        }
                        size="lg"
                      />
                    </div>
                  ))}
                  {/* Reserve space for the planet */}
                  <div className="w-64 h-64 mx-auto" />
                </div>
                <h2 className="text-3xl mb-2 text-pink-300 font-medium" style={{ textShadow: '0 0 10px rgba(244, 114, 182, 0.6), 0 0 20px rgba(244, 114, 182, 0.3)' }}>{currentPlanet.name}</h2>
                <p className="text-purple-200 mb-4">{currentPlanet.description}</p>
                <div className="text-sm text-gray-300">
                  <span className="inline-block bg-purple-500/20 px-3 py-1 rounded-full">
                    {currentPlanet.dayLengthDisplay} per day
                  </span>
                </div>
              </div>

              {/* Planet Info */}
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-500/20 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-5 h-5 text-blue-400" />
                      <span className="text-blue-200">Day Length</span>
                    </div>
                    <p className="text-white">{currentPlanet.dayLengthDisplay}</p>
                  </div>

                  <div className="bg-green-500/20 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-5 h-5 text-green-400" />
                      <span className="text-green-200">Gravity</span>
                    </div>
                    <p className="text-white">{currentPlanet.gravity}</p>
                  </div>
                </div>

                <div className="bg-amber-500/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer className="w-5 h-5 text-amber-400" />
                    <span className="text-amber-200">Climate</span>
                  </div>
                  <p className="text-white">{currentPlanet.climate}</p>
                </div>

                <div className="bg-purple-500/20 rounded-lg p-4">
                  <h4 className="text-purple-200 mb-2">Key Features:</h4>
                  <ul className="text-white text-sm space-y-1">
                    {currentPlanet.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-500/20 rounded-lg p-4">
                  <h4 className="text-gray-200 mb-2">Atmosphere:</h4>
                  <p className="text-white text-sm">{currentPlanet.atmosphere}</p>
                </div>
              </div>
            </div>

            {/* Time Zone Selection */}
            {selectedPlanet === currentPlanet.name && (
              <div className="mt-8 pt-8 border-t border-purple-500/30">
                <h3 className="text-xl text-purple-200 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Select Your Location
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentPlanet.timeZones.map((timeZone: any) => (
                    <TooltipProvider key={timeZone.name}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => setSelectedTimeZone(timeZone)}
                            className={`p-4 rounded-lg border-2 transition-all text-left ${
                              selectedTimeZone?.name === timeZone.name
                                ? 'bg-purple-500/30 border-purple-400 shadow-lg shadow-purple-500/25'
                                : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-white font-medium">{timeZone.name}</span>
                              <span className="text-sm text-purple-300">
                                {timeZone.offset >= 0 ? '+' : ''}{timeZone.offset}h
                              </span>
                            </div>
                            <div className="text-sm text-gray-400">
                              Longitude: {timeZone.longitude}° • Local: {calculateLocalTime(timeZone.offset)}
                            </div>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="max-w-xs">
                          <p className="text-sm">
                            Selecting this timezone will match you with beings who have compatible awake hours in the {timeZone.name} region, optimizing your cosmic connections for meaningful conversations.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          {selectedPlanet !== currentPlanet.name ? (
            <Button
              onClick={selectCurrentPlanet}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-8 py-4 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-purple-500/30 animate-pulse"
            >
              <Globe className="w-5 h-5 mr-2" />
              Select {currentPlanet.name}
            </Button>
          ) : (
            <div className="text-center">
              <div className="mb-2">
                <div className="inline-flex items-center gap-2 text-green-400 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  Planet selected — set your schedule next
                </div>
              </div>
              <Button
                onClick={onProceed}
                size="lg"
                className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 px-8 py-4 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-green-500/30"
                disabled={!selectedTimeZone}
              >
                <ArrowRight className="w-5 h-5 mr-2" />
                Continue to schedule
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
