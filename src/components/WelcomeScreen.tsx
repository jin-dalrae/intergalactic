import React, { useState } from 'react';
import { Button } from './ui/button';
import { Rocket, Stars, Globe, Clock, ArrowRightLeft, Shuffle } from 'lucide-react';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  const [selectedPlanet, setSelectedPlanet] = useState<string>('');

  const showPlanetInfo = (planetName: string) => {
    setSelectedPlanet(planetName);
    setTimeout(() => setSelectedPlanet(''), 2000);
  };

  return (
    <div className="size-full flex flex-col items-center justify-center p-8 text-center text-white">
      <div className="mb-12 relative">
        <div className="absolute -inset-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-15 blur-2xl animate-pulse" />
        <div className="relative bg-gradient-to-r from-purple-400 to-pink-400 p-8 rounded-full shadow-2xl">
          <Rocket className="w-20 h-20 text-white" />
        </div>
      </div>

      <div className="mb-6 flex items-center gap-3">
        <Stars className="w-10 h-10 text-yellow-300 animate-pulse" />
        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-300 via-pink-300 to-blue-300 bg-clip-text text-transparent">
          CosmicSync
        </h1>
        <Globe className="w-10 h-10 text-blue-300 animate-pulse" />
      </div>

      <div className="mb-8">
        <p className="text-2xl mb-3 text-purple-200 font-medium">
          Convert time across worlds
        </p>
        <p className="text-gray-300 mb-4 max-w-lg leading-relaxed text-lg">
          See what time it is on Mars while you're on Earth. Find overlap windows,
          and switch your day rhythm to another planet's cycle.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-12 max-w-2xl">
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-purple-500/20">
          <Clock className="w-8 h-8 text-purple-400 mx-auto mb-2" />
          <p className="text-sm text-purple-200">Live Clocks</p>
          <p className="text-xs text-gray-400">Real planetary time</p>
        </div>
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-blue-500/20">
          <ArrowRightLeft className="w-8 h-8 text-blue-400 mx-auto mb-2" />
          <p className="text-sm text-blue-200">Overlap</p>
          <p className="text-xs text-gray-400">When both are awake</p>
        </div>
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-emerald-500/20">
          <Shuffle className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
          <p className="text-sm text-emerald-200">Day Switcher</p>
          <p className="text-xs text-gray-400">Follow another rhythm</p>
        </div>
      </div>

      <div className="space-y-6">
        <Button
          onClick={onGetStarted}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-16 py-8 text-xl rounded-full transform hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-purple-500/25"
        >
          <Rocket className="w-6 h-6 mr-3" />
          Set your home planet
        </Button>

        <div className="flex items-center justify-center gap-4 text-sm text-gray-400 mt-8 flex-wrap">
          {['Earth', 'Mars', 'Mercury', 'Venus', 'Jupiter'].map((planet) => (
            <div
              key={planet}
              className={`flex items-center gap-2 transition-all hover:text-purple-300 cursor-pointer ${
                selectedPlanet === planet ? 'text-purple-300 scale-110' : ''
              }`}
              onClick={() => showPlanetInfo(planet)}
            >
              <div className={`w-3 h-3 rounded-full ${
                planet === 'Earth' ? 'bg-blue-500' :
                planet === 'Mars' ? 'bg-red-500' :
                planet === 'Mercury' ? 'bg-gray-400' :
                planet === 'Venus' ? 'bg-yellow-400' :
                'bg-orange-500'
              }`} />
              <span>{planet}</span>
            </div>
          ))}
        </div>

        {selectedPlanet && (
          <div className="mt-4 bg-black/40 backdrop-blur-sm rounded-lg p-3 border border-purple-500/30">
            <p className="text-purple-200 text-sm">
              {selectedPlanet === 'Mars' ? 'Mars sol = 24h 37m (0.6h longer than Earth)' :
               selectedPlanet === 'Earth' ? 'Earth day = 24h reference clock' :
               selectedPlanet === 'Mercury' ? 'Mercury day = 58.6 Earth days' :
               selectedPlanet === 'Venus' ? 'Venus day = 243 Earth days' :
               'Jupiter day = 9.9 Earth hours'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}