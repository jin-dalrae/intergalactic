import React, { useState } from 'react';
import { UserProfile } from '../App';
import { PlanetSelectionStep } from './PlanetSelectionStep';
import { TimezoneSetupStep } from './TimezoneSetupStep';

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

export function SignUpScreen({ onProfileCreated }: SignUpScreenProps) {
  // Multi-step flow
  const [currentStep, setCurrentStep] = useState<'planet' | 'personal'>('planet');
  
  // Planet selection
  const [currentPlanetIndex, setCurrentPlanetIndex] = useState(0);
  const [selectedPlanet, setSelectedPlanet] = useState('');
  const [selectedTimeZone, setSelectedTimeZone] = useState<{name: string, offset: number, longitude: number} | null>(null);
  const [transitionDirection, setTransitionDirection] = useState<'left' | 'right' | 'none'>('none');

  // Keyboard navigation is handled in PlanetSelectionStep
  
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

  const getMaxSleepHours = () => {
    const planet = planets.find(p => p.name === selectedPlanet);
    if (!planet) return 24;
    
    if (planet.dayLengthEarthHours > 100) return 48;
    if (planet.dayLengthEarthHours < 12) return 12;
    return 24;
  };

  const getMaxAwakeHours = () => {
    const planet = planets.find(p => p.name === selectedPlanet);
    if (!planet) return 72;
    
    if (planet.dayLengthEarthHours > 100) return 120;
    if (planet.dayLengthEarthHours < 12) return 36;
    return 72;
  };

  const proceedToPersonalDetails = () => {
    if (selectedPlanet && selectedTimeZone) {
      setCurrentStep('personal');
    }
  };

  if (currentStep === 'planet') {
    return (
      <PlanetSelectionStep
        planets={planets}
        currentPlanetIndex={currentPlanetIndex}
        setCurrentPlanetIndex={setCurrentPlanetIndex}
        selectedPlanet={selectedPlanet}
        setSelectedPlanet={setSelectedPlanet}
        selectedTimeZone={selectedTimeZone}
        setSelectedTimeZone={setSelectedTimeZone}
        transitionDirection={transitionDirection}
        setTransitionDirection={setTransitionDirection}
        onProceed={proceedToPersonalDetails}
        calculateLocalTime={calculateLocalTime}
      />
    );
  }

  return (
    <TimezoneSetupStep
      onBack={() => setCurrentStep('planet')}
      selectedPlanet={selectedPlanet}
      selectedTimeZone={selectedTimeZone}
      username={username}
      setUsername={setUsername}
      currentDeviceTime={currentDeviceTime}
      getPlanetDayLength={getPlanetDayLength}
      currentPhase={currentPhase}
      setCurrentPhase={setCurrentPhase}
      hoursUntilSleep={hoursUntilSleep}
      setHoursUntilSleep={setHoursUntilSleep}
      sleepDurationHours={sleepDurationHours}
      setSleepDurationHours={setSleepDurationHours}
      awakeDurationHours={awakeDurationHours}
      setAwakeDurationHours={setAwakeDurationHours}
      getMaxAwakeHours={getMaxAwakeHours}
      getMaxSleepHours={getMaxSleepHours}
      calculateBestChatTime={calculateBestChatTime}
      handleSubmit={handleSubmit}
      planets={planets}
    />
  );
}
