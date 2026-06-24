import React, { useState, useEffect } from 'react';
import { Clock, Globe, Calendar } from 'lucide-react';
import { PlanetaryTimeSystem, PlanetaryDateTime, PLANETS } from './PlanetaryDateTimeSystem';

interface PlanetaryTimeDisplayProps {
  planetName: string;
  timeZone: string;
  showDate?: boolean;
  showTimeZone?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function PlanetaryTimeDisplay({ 
  planetName, 
  timeZone, 
  showDate = true, 
  showTimeZone = true,
  className = '',
  size = 'md'
}: PlanetaryTimeDisplayProps) {
  const [planetaryTime, setPlanetaryTime] = useState<PlanetaryDateTime | null>(null);

  useEffect(() => {
    const updateTime = () => {
      try {
        const currentTime = PlanetaryTimeSystem.getCurrentPlanetaryTime(planetName, timeZone);
        setPlanetaryTime(currentTime);
      } catch (error) {
        console.error('Error calculating planetary time:', error);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000); // Update every second
    
    return () => clearInterval(interval);
  }, [planetName, timeZone]);

  if (!planetaryTime) {
    return (
      <div className={`animate-pulse bg-white/10 rounded-lg h-12 ${className}`}>
        <div className="h-full bg-purple-500/20 rounded"></div>
      </div>
    );
  }

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4', 
    lg: 'w-5 h-5'
  };

  const planet = PLANETS[planetName];

  return (
    <div className={`bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-3 border border-purple-500/30 ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        <Globe className={`${iconSizes[size]} text-purple-300`} />
        <span className={`${sizeClasses[size]} text-purple-200`}>
          {planetName} Local Time
        </span>
      </div>
      
      <div className="space-y-1">
        {/* Time Display */}
        <div className="flex items-center gap-2">
          <Clock className={`${iconSizes[size]} text-white`} />
          <span className={`${size === 'lg' ? 'text-xl' : size === 'md' ? 'text-lg' : 'text-base'} text-white font-mono`}>
            {String(planetaryTime.hour).padStart(2, '0')}:
            {String(planetaryTime.minute).padStart(2, '0')}:
            {String(planetaryTime.second).padStart(2, '0')}
          </span>
          {showTimeZone && (
            <span className={`${sizeClasses[size]} text-purple-200 ml-1`}>
              {timeZone}
            </span>
          )}
        </div>

        {/* Date Display */}
        {showDate && (
          <div className="flex items-center gap-2">
            <Calendar className={`${iconSizes[size]} text-purple-300`} />
            <span className={`${sizeClasses[size]} text-purple-100`}>
              {PlanetaryTimeSystem.formatPlanetaryDateTime(planetaryTime, 'date')}
            </span>
          </div>
        )}

        {/* Planet Info */}
        <div className="text-xs text-purple-200 mt-2 space-y-1">
          <div>Day length: {planet.dayLengthEarthHours < 24 ? 
            `${planet.dayLengthEarthHours.toFixed(1)} Earth hours` : 
            `${(planet.dayLengthEarthHours / 24).toFixed(1)} Earth days`}
          </div>
          <div>Year length: {planet.orbitalPeriodEarthDays < 365 ? 
            `${Math.round(planet.orbitalPeriodEarthDays)} Earth days` :
            `${(planet.orbitalPeriodEarthDays / 365.25).toFixed(1)} Earth years`}
          </div>
        </div>
      </div>
    </div>
  );
}

interface TimeDifferenceDisplayProps {
  userPlanet: string;
  userTimeZone: string;
  matchPlanet: string;
  matchTimeZone: string;
  className?: string;
}

export function TimeDifferenceDisplay({
  userPlanet,
  userTimeZone, 
  matchPlanet,
  matchTimeZone,
  className = ''
}: TimeDifferenceDisplayProps) {
  const [timeDiff, setTimeDiff] = useState<{
    fromPlanetaryTime: PlanetaryDateTime;
    toPlanetaryTime: PlanetaryDateTime;
    timeDifferenceDescription: string;
  } | null>(null);

  useEffect(() => {
    const updateTimeDiff = () => {
      try {
        const diff = PlanetaryTimeSystem.calculateTimeDifference(
          new Date(),
          userPlanet,
          matchPlanet, 
          userTimeZone,
          matchTimeZone
        );
        setTimeDiff(diff);
      } catch (error) {
        console.error('Error calculating time difference:', error);
      }
    };

    updateTimeDiff();
    const interval = setInterval(updateTimeDiff, 1000);
    
    return () => clearInterval(interval);
  }, [userPlanet, userTimeZone, matchPlanet, matchTimeZone]);

  if (!timeDiff) {
    return <div className="animate-pulse bg-white/10 rounded h-8"></div>;
  }

  return (
    <div className={`bg-blue-500/20 rounded-lg p-3 border border-blue-500/30 ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        <Clock className="w-4 h-4 text-blue-300" />
        <span className="text-sm text-blue-200">Time Sync</span>
      </div>
      <p className="text-blue-100 text-sm">
        {timeDiff.timeDifferenceDescription}
      </p>
      
      <div className="grid grid-cols-2 gap-3 mt-3">
        <div className="bg-white/5 rounded p-2">
          <div className="text-xs text-gray-300">Your time ({userPlanet})</div>
          <div className="text-white font-mono">
            {PlanetaryTimeSystem.formatPlanetaryDateTime(timeDiff.fromPlanetaryTime, 'time')}
          </div>
        </div>
        <div className="bg-white/5 rounded p-2">
          <div className="text-xs text-gray-300">Their time ({matchPlanet})</div>
          <div className="text-white font-mono">
            {PlanetaryTimeSystem.formatPlanetaryDateTime(timeDiff.toPlanetaryTime, 'time')}
          </div>
        </div>
      </div>
    </div>
  );
}

interface BestChatTimeDisplayProps {
  userProfile: {
    planet: string;
    timeZone: string;
    sleepSchedule: any;
  };
  matchProfile: {
    planet: string;
    timeZone: string;
    sleepSchedule: any;
  };
  className?: string;
}

export function BestChatTimeDisplay({
  userProfile,
  matchProfile,
  className = ''
}: BestChatTimeDisplayProps) {
  const [bestTime, setBestTime] = useState<{
    userPlanetaryTime: PlanetaryDateTime;
    matchPlanetaryTime: PlanetaryDateTime;
    description: string;
    isOptimalTime: boolean;
    earliestOptimalTime: string;
  } | null>(null);

  useEffect(() => {
    const updateBestTime = () => {
      try {
        const result = PlanetaryTimeSystem.calculateBestChatTimePlanetary(userProfile, matchProfile);
        setBestTime(result);
      } catch (error) {
        console.error('Error calculating best chat time:', error);
      }
    };

    updateBestTime();
    const interval = setInterval(updateBestTime, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, [userProfile, matchProfile]);

  if (!bestTime) {
    return <div className="animate-pulse bg-white/10 rounded h-12"></div>;
  }

  return (
    <div className={`bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg p-4 border border-green-500/30 ${className}`}>
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-5 h-5 text-green-300" />
        <span className="text-lg text-green-200">Best Chat Window</span>
        {bestTime.isOptimalTime && (
          <span className="text-xs bg-green-600/30 px-2 py-1 rounded text-green-100">
            OPTIMAL
          </span>
        )}
      </div>

      <p className="text-green-100 mb-4">
        {bestTime.description}
      </p>

      {/* Earliest Optimal Time */}
      <div className="bg-white/10 rounded-lg p-3 mb-4">
        <div className="text-sm text-gray-300 mb-1">📅 Earliest Optimal Connection Time</div>
        <div className="text-white font-medium">
          {bestTime.earliestOptimalTime}
        </div>
        {!bestTime.isOptimalTime && (
          <div className="text-xs text-yellow-300 mt-1">
            ⚠️ Sleep cycles don't align perfectly - showing next available window
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-white/10 rounded-lg p-3">
          <div className="text-sm text-gray-300 mb-1">Your {userProfile.planet} time</div>
          <div className="text-white">
            <div className="font-mono text-lg">
              {String(bestTime.userPlanetaryTime.hour).padStart(2, '0')}:
              {String(bestTime.userPlanetaryTime.minute).padStart(2, '0')} 
            </div>
            <div className="text-sm text-gray-300">
              {PlanetaryTimeSystem.formatPlanetaryDateTime(bestTime.userPlanetaryTime, 'date')}
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 rounded-lg p-3">
          <div className="text-sm text-gray-300 mb-1">Their {matchProfile.planet} time</div>
          <div className="text-white">
            <div className="font-mono text-lg">
              {String(bestTime.matchPlanetaryTime.hour).padStart(2, '0')}:
              {String(bestTime.matchPlanetaryTime.minute).padStart(2, '0')}
            </div>
            <div className="text-sm text-gray-300">
              {PlanetaryTimeSystem.formatPlanetaryDateTime(bestTime.matchPlanetaryTime, 'date')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}