import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { UserProfile } from '../App';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Clock, MapPin, User, Bed, Activity, Globe, Thermometer, Zap, Calendar } from 'lucide-react';
import { Planet3D } from './Planet3D';
import { PlanetaryTimeDisplay } from './PlanetaryTimeDisplay';

interface SignUpScreenProps {
  onProfileCreated: (profile: UserProfile) => void;
}

const planets = [
  { 
    name: 'Mercury', 
    color: 'bg-gray-400',
    gradientFrom: 'from-gray-400',
    gradientTo: 'to-gray-600',
    dayLengthEarthHours: 1407.6, // 58.6 Earth days
    dayLengthDisplay: '58.6 Earth days',
    planetaryHoursPerEarthHour: 0.017, // Very slow planetary hours
    species: 'Mercurian',
    description: 'The closest planet to our star, with extreme day lengths perfect for deep contemplation.',
    features: ['Extreme temperatures', 'No atmosphere', 'Heavily cratered', 'Iron core'],
    climate: '430°C day / -170°C night',
    gravity: '38% of Earth',
    atmosphere: 'Virtually none',
    timeZones: [
      { name: 'Mercury Prime', offset: 0, longitude: 0 },
      { name: 'Caloris Basin', offset: 12, longitude: 90 },
      { name: 'Dark Side Central', offset: -12, longitude: -90 },
      { name: 'Twilight Zone', offset: 6, longitude: 45 }
    ]
  },
  { 
    name: 'Venus', 
    color: 'bg-yellow-500',
    gradientFrom: 'from-yellow-400',
    gradientTo: 'to-orange-500',
    dayLengthEarthHours: 5832, // 243 Earth days
    dayLengthDisplay: '243 Earth days',
    planetaryHoursPerEarthHour: 0.004, // Extremely slow planetary hours
    species: 'Venusian',
    description: 'The evening star with the longest days in our solar system and cloud cities.',
    features: ['Dense clouds', 'Retrograde rotation', 'Volcanic surface', 'Cloud cities'],
    climate: '462°C surface temperature',
    gravity: '91% of Earth',
    atmosphere: '96% CO₂, sulfuric acid clouds',
    timeZones: [
      { name: 'Venus Prime', offset: 0, longitude: 0 },
      { name: 'Cloud City Alpha', offset: 30, longitude: 90 },
      { name: 'Ishtar Terra', offset: -30, longitude: -90 },
      { name: 'Maxwell Montes', offset: 15, longitude: 45 }
    ]
  },
  { 
    name: 'Earth', 
    color: 'bg-blue-500',
    gradientFrom: 'from-blue-500',
    gradientTo: 'to-green-500',
    dayLengthEarthHours: 24,
    dayLengthDisplay: '24 hours',
    planetaryHoursPerEarthHour: 1.0,
    species: 'Earthling',
    description: 'The blue marble, our home world with perfect conditions for diverse life.',
    features: ['Liquid water oceans', 'Oxygen atmosphere', 'Diverse biomes', 'One large moon'],
    climate: 'Temperate with seasons',
    gravity: '100% (reference)',
    atmosphere: '78% N₂, 21% O₂',
    timeZones: [
      { name: 'GMT', offset: 0, longitude: 0 },
      { name: 'EST', offset: -5, longitude: -75 },
      { name: 'PST', offset: -8, longitude: -120 },
      { name: 'JST', offset: 9, longitude: 135 }
    ]
  },
  { 
    name: 'Mars', 
    color: 'bg-red-500',
    gradientFrom: 'from-red-500',
    gradientTo: 'to-red-700',
    dayLengthEarthHours: 24.6,
    dayLengthDisplay: '24.6 Earth hours',
    planetaryHoursPerEarthHour: 1.0,
    species: 'Martian',
    description: 'The Red Planet offers a familiar day cycle with stunning rust-colored landscapes.',
    features: ['Iron oxide surface', 'Polar ice caps', 'Ancient riverbeds', 'Two small moons'],
    climate: 'Cold desert with dust storms',
    gravity: '38% of Earth',
    atmosphere: 'Thin CO₂ atmosphere',
    timeZones: [
      { name: 'Mars Central', offset: 0, longitude: 0 },
      { name: 'Olympus West', offset: -3, longitude: -90 },
      { name: 'Valles East', offset: 4, longitude: 120 },
      { name: 'Polar North', offset: -6, longitude: -180 }
    ]
  },
  { 
    name: 'Jupiter', 
    color: 'bg-orange-500',
    gradientFrom: 'from-orange-500',
    gradientTo: 'to-amber-600',
    dayLengthEarthHours: 9.9,
    dayLengthDisplay: '9.9 Earth hours',
    planetaryHoursPerEarthHour: 2.42, // Fast planetary hours
    species: 'Jovian',
    description: 'The gas giant with rapid rotation, featuring the famous Great Red Spot storm.',
    features: ['Great Red Spot', '95+ moons', 'Radiation belts', 'No solid surface'],
    climate: 'Turbulent gas storms',
    gravity: '236% of Earth',
    atmosphere: 'Hydrogen and helium',
    timeZones: [
      { name: 'Great Red Spot', offset: 0, longitude: 0 },
      { name: 'Europa Station', offset: 2, longitude: 60 },
      { name: 'Io Base', offset: -3, longitude: -90 },
      { name: 'Ganymede Hub', offset: 4, longitude: 120 }
    ]
  },
  { 
    name: 'Saturn', 
    color: 'bg-yellow-300',
    gradientFrom: 'from-yellow-300',
    gradientTo: 'to-amber-400',
    dayLengthEarthHours: 10.7,
    dayLengthDisplay: '10.7 Earth hours',
    planetaryHoursPerEarthHour: 2.24, // Fast planetary hours
    species: 'Saturnian',
    description: 'The ringed beauty with spectacular ice rings and numerous fascinating moons.',
    features: ['Spectacular rings', '146 moons', 'Hexagonal pole', 'Low density'],
    climate: 'Cold gas giant storms',
    gravity: '91% of Earth',
    atmosphere: 'Hydrogen and helium',
    timeZones: [
      { name: 'Ring Central', offset: 0, longitude: 0 },
      { name: 'Titan Station', offset: 3, longitude: 90 },
      { name: 'Enceladus Base', offset: -2, longitude: -60 },
      { name: 'Cassini Division', offset: 5, longitude: 150 }
    ]
  },
  { 
    name: 'Uranus', 
    color: 'bg-cyan-400',
    gradientFrom: 'from-cyan-400',
    gradientTo: 'to-blue-500',
    dayLengthEarthHours: 17.2,
    dayLengthDisplay: '17.2 Earth hours',
    planetaryHoursPerEarthHour: 1.4, // Moderately fast planetary hours
    species: 'Uranian',
    description: 'The ice giant tilted on its side, with unique seasonal cycles and methane clouds.',
    features: ['Tilted 98° rotation', 'Methane atmosphere', 'Faint rings', '27 known moons'],
    climate: 'Frigid methane storms',
    gravity: '89% of Earth',
    atmosphere: 'Hydrogen, helium, methane',
    timeZones: [
      { name: 'Uranus Prime', offset: 0, longitude: 0 },
      { name: 'Miranda Station', offset: 4, longitude: 90 },
      { name: 'Ariel Base', offset: -4, longitude: -90 },
      { name: 'Titania Hub', offset: 8, longitude: 180 }
    ]
  },
  { 
    name: 'Neptune', 
    color: 'bg-blue-600',
    gradientFrom: 'from-blue-600',
    gradientTo: 'to-indigo-700',
    dayLengthEarthHours: 16.1,
    dayLengthDisplay: '16.1 Earth hours',
    planetaryHoursPerEarthHour: 1.49, // Fast planetary hours
    species: 'Neptunian',
    description: 'The windiest planet with supersonic storms and a deep blue mysterious beauty.',
    features: ['Fastest winds in solar system', 'Deep blue color', 'Great Dark Spot', '14 known moons'],
    climate: 'Supersonic methane winds',
    gravity: '114% of Earth',
    atmosphere: 'Hydrogen, helium, methane',
    timeZones: [
      { name: 'Neptune Central', offset: 0, longitude: 0 },
      { name: 'Triton Station', offset: 4, longitude: 90 },
      { name: 'Storm Eye', offset: -4, longitude: -90 },
      { name: 'Deep Current', offset: 8, longitude: 180 }
    ]
  }
];

const alienSpecies = [
  'Navi', 'Vulcan', 'Twilek', 'Asari', 'Protoss', 'Draenei'
];



export function SignUpScreen({ onProfileCreated }: SignUpScreenProps) {
  // Multi-step flow
  const [currentStep, setCurrentStep] = useState<'planet' | 'personal'>('planet');
  
  // Planet selection
  const [currentPlanetIndex, setCurrentPlanetIndex] = useState(0);
  const [selectedPlanet, setSelectedPlanet] = useState('');
  const [selectedTimeZone, setSelectedTimeZone] = useState<{name: string, offset: number, longitude: number} | null>(null);
  const [transitionDirection, setTransitionDirection] = useState<'left' | 'right' | 'none'>('none');

  // Keyboard navigation
  React.useEffect(() => {
    if (currentStep === 'planet') {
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
            proceedToPersonalDetails();
          }
        }
      };

      window.addEventListener('keydown', handleKeyPress);
      return () => window.removeEventListener('keydown', handleKeyPress);
    }
  }, [currentStep, currentPlanetIndex, selectedPlanet, selectedTimeZone]);
  
  // Personal details
  const [username, setUsername] = useState('');
  
  // New detailed sleep schedule
  const [hoursUntilSleep, setHoursUntilSleep] = useState(8);
  const [sleepDurationHours, setSleepDurationHours] = useState(8);
  const [awakeDurationHours, setAwakeDurationHours] = useState(16);
  const [currentPhase, setCurrentPhase] = useState<'awake' | 'sleeping'>('awake');
  
  const [currentDeviceTime] = useState(() => {
    const now = new Date();
    return now.toTimeString().slice(0, 5);
  });

  const handleSubmit = () => {
    if (!username || !selectedPlanet || !selectedTimeZone) return;

    const currentLocalTime = calculateLocalTime(selectedTimeZone.offset);
    
    const profile: UserProfile = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      planet: selectedPlanet,
      longitude: selectedTimeZone.longitude,
      timeZone: selectedTimeZone.name,
      localTime: currentLocalTime,
      sleepSchedule: {
        hoursUntilSleep,
        sleepDurationHours,
        awakeDurationHours,
        currentPhase,
        deviceTimeAtSetup: currentDeviceTime
      },
      bestChatTime: calculateBestChatTime(hoursUntilSleep, sleepDurationHours, awakeDurationHours)
    };

    onProfileCreated(profile);
  };

  const calculateLocalTime = (timezoneOffset: number) => {
    // Calculate local time based on timezone offset
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const localTime = new Date(utc + (timezoneOffset * 3600000));
    return localTime.toTimeString().slice(0, 5);
  };

  const calculateBestChatTime = (hoursUntilSleep: number, sleepDuration: number, awakeDuration: number) => {
    // Calculate optimal chat window based on sleep schedule
    const totalCycle = sleepDuration + awakeDuration;
    const midAwakePoint = Math.floor(awakeDuration / 2);
    const optimalStart = (hoursUntilSleep - midAwakePoint + 24) % 24;
    const optimalEnd = (optimalStart + 4) % 24;
    
    return `${optimalStart.toString().padStart(2, '0')}:00 - ${optimalEnd.toString().padStart(2, '0')}:00`;
  };

  const getPlanetDayLength = () => {
    const planet = planets.find(p => p.name === selectedPlanet);
    return planet?.dayLengthDisplay || '24 hours';
  };

  const getPlanetaryTimeMultiplier = () => {
    const planet = planets.find(p => p.name === selectedPlanet);
    return planet?.planetaryHoursPerEarthHour || 1.0;
  };

  const getMaxSleepHours = () => {
    // Max sleep should be reasonable relative to planet's day length
    const planet = planets.find(p => p.name === selectedPlanet);
    if (!planet) return 24;
    
    // For very long days (Venus, Mercury), cap at 48 planetary hours
    // For short days (Jupiter, Saturn), cap at 12 planetary hours
    if (planet.dayLengthEarthHours > 100) return 48;
    if (planet.dayLengthEarthHours < 12) return 12;
    return 24;
  };

  const getMaxAwakeHours = () => {
    const planet = planets.find(p => p.name === selectedPlanet);
    if (!planet) return 72;
    
    // Max awake should be 3x the planet's day for very long cycles
    if (planet.dayLengthEarthHours > 100) return 120;
    if (planet.dayLengthEarthHours < 12) return 36;
    return 72;
  };

  const getAvailableTimeZones = () => {
    const planet = planets.find(p => p.name === selectedPlanet);
    return planet?.timeZones || [];
  };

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

  const selectCurrentPlanet = () => {
    const planet = planets[currentPlanetIndex];
    setSelectedPlanet(planet.name);
    setSelectedTimeZone(planet.timeZones[0]); // Auto-select first timezone
    
    setTimeout(() => {
      setCurrentStep('personal');
    }, 100);
  };

  const proceedToPersonalDetails = () => {
    if (selectedPlanet && selectedTimeZone) {
      setCurrentStep('personal');
    }
  };

  if (currentStep === 'planet') {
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
                      {currentPlanet.features.map((feature, index) => (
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
                    {currentPlanet.timeZones.map((timeZone) => (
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
                  onClick={proceedToPersonalDetails}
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

  // Personal Details Step
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-white py-8">
      <Card className="w-full max-w-md lg:max-w-4xl xl:max-w-6xl bg-black/40 backdrop-blur-sm border-purple-500/30">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-white flex items-center justify-center gap-2">
            <User className="w-6 h-6" />
            Personal Details
          </CardTitle>
          <p className="text-purple-200 text-sm">
            Selected: {selectedPlanet} • {selectedTimeZone?.name}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button
            onClick={() => setCurrentStep('planet')}
            variant="outline"
            size="sm"
            className="bg-white/5 border-purple-500/30 text-purple-200 hover:bg-purple-500/20"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Change planet
          </Button>

          {/* Username */}
          <div className="space-y-2">
            <Label htmlFor="username" className="text-purple-200">Username</Label>
            <Input
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your cosmic name"
              className="bg-white/10 border-purple-500/30 text-white placeholder:text-gray-400"
            />
          </div>

          {/* Current Planetary Time */}
          {selectedPlanet && selectedTimeZone && (
            <div className="mb-4">
              <PlanetaryTimeDisplay
                planetName={selectedPlanet}
                timeZone={selectedTimeZone.name}
                size="sm"
                className="mb-3"
              />
            </div>
          )}

          {/* Current Status */}
          <div className="bg-blue-500/20 rounded-lg p-3">
            <p className="text-blue-200 text-sm mb-2">📱 Current device time: {currentDeviceTime}</p>
            <p className="text-blue-100 text-xs">
              Planet day length: {getPlanetDayLength()}
            </p>
            {selectedPlanet && (
              <p className="text-blue-100 text-xs mt-1">
                💫 Sleep/wake times are in {selectedPlanet} planetary hours
              </p>
            )}
          </div>

          {/* Current Phase */}
          <div className="space-y-2">
            <Label className="text-purple-200 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Current Status
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant={currentPhase === 'awake' ? 'default' : 'outline'}
                onClick={() => setCurrentPhase('awake')}
                className={`${currentPhase === 'awake' 
                  ? 'bg-green-500 hover:bg-green-600 text-white' 
                  : 'bg-white/10 border-green-500/30 text-green-200 hover:bg-green-500/20'
                }`}
              >
                🌞 Awake
              </Button>
              <Button
                type="button"
                variant={currentPhase === 'sleeping' ? 'default' : 'outline'}
                onClick={() => setCurrentPhase('sleeping')}
                className={`${currentPhase === 'sleeping' 
                  ? 'bg-purple-500 hover:bg-purple-600 text-white' 
                  : 'bg-white/10 border-purple-500/30 text-purple-200 hover:bg-purple-500/20'
                }`}
              >
                🌙 Sleeping
              </Button>
            </div>
          </div>

          {/* Sleep Schedule Configuration */}
          <div className="space-y-4">
            <Label className="text-purple-200 flex items-center gap-2">
              <Bed className="w-4 h-4" />
              Sleep Schedule (in {selectedPlanet || 'planetary'} hours)
            </Label>
            
            <div className="space-y-3">
              <div>
                <Label className="text-sm text-gray-300">
                  {currentPhase === 'awake' ? 'Planetary hours until you sleep' : 'Planetary hours until you wake up'}
                </Label>
                <div className="flex items-center gap-3 mt-1">
                  <input
                    type="range"
                    min="1"
                    max={getMaxAwakeHours()}
                    value={hoursUntilSleep}
                    onChange={(e) => setHoursUntilSleep(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-white/20 rounded-lg appearance-none slider"
                  />
                  <span className="text-white text-sm min-w-[3rem]">{hoursUntilSleep}h</span>
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-300">Sleep duration (planetary hours)</Label>
                <div className="flex items-center gap-3 mt-1">
                  <input
                    type="range"
                    min="2"
                    max={getMaxSleepHours()}
                    value={sleepDurationHours}
                    onChange={(e) => {
                      const sleep = parseInt(e.target.value);
                      setSleepDurationHours(sleep);
                    }}
                    className="flex-1 h-2 bg-white/20 rounded-lg appearance-none slider"
                  />
                  <span className="text-white text-sm min-w-[3rem]">{sleepDurationHours}h</span>
                </div>
              </div>

              <div>
                <Label className="text-sm text-gray-300">Awake duration (planetary hours)</Label>
                <div className="flex items-center gap-3 mt-1">
                  <input
                    type="range"
                    min="4"
                    max={getMaxAwakeHours()}
                    value={awakeDurationHours}
                    onChange={(e) => setAwakeDurationHours(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-white/20 rounded-lg appearance-none slider"
                  />
                  <span className="text-white text-sm min-w-[3rem]">{awakeDurationHours}h</span>
                </div>
              </div>
            </div>

            <div className="bg-purple-500/20 rounded-lg p-3 text-xs">
              <p className="text-purple-200">
                📊 Your cycle: {sleepDurationHours}h sleep + {awakeDurationHours}h awake = {sleepDurationHours + awakeDurationHours}h total
              </p>
              <p className="text-purple-100 mt-1">
                🌍 In Earth time: ~{((sleepDurationHours / (planets.find(p => p.name === selectedPlanet)?.planetaryHoursPerEarthHour || 1))).toFixed(1)}h sleep
              </p>
              <p className="text-purple-100 mt-1">
                💫 Optimal chat time: {calculateBestChatTime(hoursUntilSleep, sleepDurationHours, awakeDurationHours)}
              </p>
            </div>
          </div>

          <Button 
            onClick={handleSubmit}
            disabled={!username || !selectedPlanet || !selectedTimeZone}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          >
            Open time converter
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}