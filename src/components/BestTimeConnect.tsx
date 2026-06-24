import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { PlanetTarget, UserProfile } from '../App';
import { Clock, Bell, Sun, Moon, Bed, Globe } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { PlanetaryTimeDisplay, TimeDifferenceDisplay, BestChatTimeDisplay } from './PlanetaryTimeDisplay';
import { PlanetaryTimeSystem, PLANETS } from './PlanetaryDateTimeSystem';

interface BestTimeConnectProps {
  userProfile: UserProfile | null;
  compareTarget: PlanetTarget | null;
  onCompareTargetChange: (target: PlanetTarget) => void;
}

interface SyncWindow {
  userPlanetaryStartHour: number;
  userPlanetaryEndHour: number;
  userPlanetaryStartDateTime: string;
  userPlanetaryEndDateTime: string;
  partnerPlanetaryStartDateTime: string;
  partnerPlanetaryEndDateTime: string;
  quality: 'optimal' | 'good' | 'fair';
  durationInUserPlanetaryHours: number;
  earliestDateTime: string;
}

// Planet data for time calculations - now uses the comprehensive system
const getPlanetData = (planetName: string) => {
  const planet = PLANETS[planetName];
  if (!planet) return PLANETS['Earth'];
  
  return {
    dayLengthEarthHours: planet.dayLengthEarthHours,
    planetaryHoursPerEarthHour: 24 / planet.dayLengthEarthHours
  };
};

// Calculate if user is awake at a specific planetary time offset
const isUserAwakeAtPlanetaryHour = (
  sleepSchedule: UserProfile['sleepSchedule'], 
  planetaryHoursFromNow: number
): boolean => {
  const cycleDuration = sleepSchedule.sleepDurationHours + sleepSchedule.awakeDurationHours;
  const currentCyclePosition = (sleepSchedule.hoursUntilSleep + planetaryHoursFromNow) % cycleDuration;
  
  if (sleepSchedule.currentPhase === 'awake') {
    // If currently awake, sleeping starts after hoursUntilSleep
    return currentCyclePosition < sleepSchedule.awakeDurationHours;
  } else {
    // If currently sleeping, awake starts after hoursUntilSleep
    return currentCyclePosition >= sleepSchedule.sleepDurationHours;
  }
};

// Convert planetary hours to display format
const formatPlanetaryHours = (planetaryHours: number): string => {
  // For very small amounts, show as minutes
  if (planetaryHours < 1) {
    return `${(planetaryHours * 60).toFixed(0)}min`;
  }
  
  const hours = Math.floor(planetaryHours);
  const minutes = Math.floor((planetaryHours % 1) * 60);
  
  if (minutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${minutes}m`;
};

// Calculate sync windows where both users are awake (in user's planetary time)
const calculateSyncWindows = (userProfile: UserProfile | null, partnerProfile: UserProfile): SyncWindow[] => {
  if (!userProfile) return [];

  const syncWindows: SyncWindow[] = [];
  let currentWindow: Partial<SyncWindow> | null = null;
  const userPlanetData = getPlanetData(userProfile.planet);
  const partnerPlanetData = getPlanetData(partnerProfile.planet);
  
  // Calculate for the next 2 full user planetary days (more comprehensive coverage)
  const totalUserPlanetaryHours = 2 * 24; // 2 full planetary days
  const stepSize = 0.5; // Check every half planetary hour for precision

  for (let userPlanetaryHour = 0; userPlanetaryHour < totalUserPlanetaryHours; userPlanetaryHour += stepSize) {
    const userAwake = isUserAwakeAtPlanetaryHour(userProfile.sleepSchedule, userPlanetaryHour);
    
    // Convert to equivalent partner planetary time to check their schedule
    const equivalentEarthTime = userPlanetaryHour / userPlanetData.planetaryHoursPerEarthHour;
    const equivalentPartnerPlanetaryTime = equivalentEarthTime * partnerPlanetData.planetaryHoursPerEarthHour;
    const partnerAwake = isUserAwakeAtPlanetaryHour(partnerProfile.sleepSchedule, equivalentPartnerPlanetaryTime);
    
    if (userAwake && partnerAwake) {
      // Both awake - start or continue window
      if (!currentWindow) {
        const startDateTime = new Date(Date.now() + (equivalentEarthTime * 60 * 60 * 1000));
        const userStartTime = PlanetaryTimeSystem.earthToPlanetary(startDateTime, userProfile.planet, userProfile.timeZone);
        const partnerStartTime = PlanetaryTimeSystem.earthToPlanetary(startDateTime, partnerProfile.planet, partnerProfile.timeZone);
        
        currentWindow = {
          userPlanetaryStartHour: userPlanetaryHour,
          userPlanetaryStartDateTime: PlanetaryTimeSystem.formatPlanetaryDateTime(userStartTime, 'full'),
          partnerPlanetaryStartDateTime: PlanetaryTimeSystem.formatPlanetaryDateTime(partnerStartTime, 'full'),
          earliestDateTime: PlanetaryTimeSystem.formatPlanetaryDateTime(userStartTime, 'full'),
          durationInUserPlanetaryHours: stepSize
        };
      } else {
        currentWindow.durationInUserPlanetaryHours = (currentWindow.durationInUserPlanetaryHours || 0) + stepSize;
      }
    } else {
      // End of sync window
      if (currentWindow && currentWindow.durationInUserPlanetaryHours && currentWindow.durationInUserPlanetaryHours >= 0.5) {
        const endDateTime = new Date(Date.now() + ((userPlanetaryHour / userPlanetData.planetaryHoursPerEarthHour) * 60 * 60 * 1000));
        const userEndTime = PlanetaryTimeSystem.earthToPlanetary(endDateTime, userProfile.planet, userProfile.timeZone);
        const partnerEndTime = PlanetaryTimeSystem.earthToPlanetary(endDateTime, partnerProfile.planet, partnerProfile.timeZone);
        
        const window: SyncWindow = {
          userPlanetaryStartHour: currentWindow.userPlanetaryStartHour!,
          userPlanetaryEndHour: userPlanetaryHour - stepSize,
          userPlanetaryStartDateTime: currentWindow.userPlanetaryStartDateTime!,
          userPlanetaryEndDateTime: PlanetaryTimeSystem.formatPlanetaryDateTime(userEndTime, 'full'),
          partnerPlanetaryStartDateTime: currentWindow.partnerPlanetaryStartDateTime!,
          partnerPlanetaryEndDateTime: PlanetaryTimeSystem.formatPlanetaryDateTime(partnerEndTime, 'full'),
          earliestDateTime: currentWindow.earliestDateTime!,
          durationInUserPlanetaryHours: currentWindow.durationInUserPlanetaryHours,
          quality: currentWindow.durationInUserPlanetaryHours >= 4 ? 'optimal' : 
                   currentWindow.durationInUserPlanetaryHours >= 2 ? 'good' : 'fair'
        };
        syncWindows.push(window);
      }
      currentWindow = null;
    }
  }

  // Close any remaining window
  if (currentWindow && currentWindow.durationInUserPlanetaryHours && currentWindow.durationInUserPlanetaryHours >= 0.5) {
    const endDateTime = new Date(Date.now() + ((totalUserPlanetaryHours / userPlanetData.planetaryHoursPerEarthHour) * 60 * 60 * 1000));
    const userEndTime = PlanetaryTimeSystem.earthToPlanetary(endDateTime, userProfile.planet, userProfile.timeZone);
    const partnerEndTime = PlanetaryTimeSystem.earthToPlanetary(endDateTime, partnerProfile.planet, partnerProfile.timeZone);
    
    const window: SyncWindow = {
      userPlanetaryStartHour: currentWindow.userPlanetaryStartHour!,
      userPlanetaryEndHour: totalUserPlanetaryHours,
      userPlanetaryStartDateTime: currentWindow.userPlanetaryStartDateTime!,
      userPlanetaryEndDateTime: PlanetaryTimeSystem.formatPlanetaryDateTime(userEndTime, 'full'),
      partnerPlanetaryStartDateTime: currentWindow.partnerPlanetaryStartDateTime!,
      partnerPlanetaryEndDateTime: PlanetaryTimeSystem.formatPlanetaryDateTime(partnerEndTime, 'full'),
      earliestDateTime: currentWindow.earliestDateTime!,
      durationInUserPlanetaryHours: currentWindow.durationInUserPlanetaryHours,
      quality: currentWindow.durationInUserPlanetaryHours >= 4 ? 'optimal' : 
               currentWindow.durationInUserPlanetaryHours >= 2 ? 'good' : 'fair'
    };
    syncWindows.push(window);
  }

  // Sort by quality and duration
  return syncWindows
    .sort((a, b) => {
      const qualityOrder = { optimal: 3, good: 2, fair: 1 };
      if (qualityOrder[a.quality] !== qualityOrder[b.quality]) {
        return qualityOrder[b.quality] - qualityOrder[a.quality];
      }
      return b.durationInUserPlanetaryHours - a.durationInUserPlanetaryHours;
    })
    .slice(0, 6); // Show top 6 windows
};

export function BestTimeConnect({ userProfile, compareTarget, onCompareTargetChange }: BestTimeConnectProps) {
  if (!compareTarget || !userProfile) return null;

  const partnerProfile = {
    planet: compareTarget.planet,
    timeZone: compareTarget.timeZone,
    sleepSchedule: compareTarget.sleepSchedule,
  };

  const syncWindows = calculateSyncWindows(userProfile, partnerProfile as UserProfile);

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'optimal':
        return 'bg-green-500/20 border-green-500/30 text-green-200';
      case 'good':
        return 'bg-blue-500/20 border-blue-500/30 text-blue-200';
      case 'fair':
        return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-200';
      default:
        return 'bg-gray-500/20 border-gray-500/30 text-gray-400';
    }
  };

  const getQualityIcon = (quality: string) => {
    switch (quality) {
      case 'optimal':
        return { icon: Sun, emoji: '🌟' };
      case 'good':
        return { icon: Sun, emoji: '✨' };
      case 'fair':
        return { icon: Moon, emoji: '🌙' };
      default:
        return { icon: Clock, emoji: '⏰' };
    }
  };



  return (
    <div className="size-full flex flex-col items-center justify-start p-4 text-white overflow-y-auto">
      <div className="w-full max-w-4xl space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            Overlap Windows
          </h2>
          <p className="text-gray-400">
            When you're both awake across {userProfile.planet} and {compareTarget.planet}
          </p>
        </div>

        <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30">
          <CardContent className="p-4">
            <p className="text-purple-200 text-sm mb-3">Compare with planet</p>
            <Select
              value={compareTarget.planet}
              onValueChange={(planet) => {
                const timeZone = PLANETS[planet]?.timeZones[0] ?? compareTarget.timeZone;
                onCompareTargetChange({ ...compareTarget, planet, timeZone });
              }}
            >
              <SelectTrigger className="bg-white/10 border-purple-500/30 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(PLANETS)
                  .filter((name) => name !== userProfile.planet)
                  .map((name) => (
                    <SelectItem key={name} value={name}>{name}</SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Current Planetary Times */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <PlanetaryTimeDisplay 
            planetName={userProfile.planet}
            timeZone={userProfile.timeZone}
            size="lg"
          />
          <PlanetaryTimeDisplay 
            planetName={compareTarget.planet}
            timeZone={compareTarget.timeZone}
            size="lg"
          />
        </div>

        {/* Time Sync Information */}
        <TimeDifferenceDisplay
          userPlanet={userProfile.planet}
          userTimeZone={userProfile.timeZone}
          matchPlanet={compareTarget.planet}
          matchTimeZone={compareTarget.timeZone}
        />

        {/* Best Chat Time Display */}
        <BestChatTimeDisplay
          userProfile={{
            planet: userProfile.planet,
            timeZone: userProfile.timeZone,
            sleepSchedule: userProfile.sleepSchedule
          }}
          matchProfile={{
            planet: compareTarget.planet,
            timeZone: compareTarget.timeZone,
            sleepSchedule: compareTarget.sleepSchedule
          }}
        />

        {/* Planet Comparison */}
        <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Globe className="w-5 h-5" />
              Planetary Data Comparison
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-500/10 rounded-lg p-4 text-center">
                <p className="text-blue-200 text-sm">You ({userProfile.planet})</p>
                <div className="mt-2 space-y-1">
                  <p className="text-white font-medium">
                    Day: {PLANETS[userProfile.planet].dayLengthEarthHours < 24 ? 
                      `${PLANETS[userProfile.planet].dayLengthEarthHours}h` : 
                      `${(PLANETS[userProfile.planet].dayLengthEarthHours / 24).toFixed(1)} Earth days`}
                  </p>
                  <p className="text-white font-medium">
                    Year: {PLANETS[userProfile.planet].orbitalPeriodEarthDays < 365 ? 
                      `${PLANETS[userProfile.planet].orbitalPeriodEarthDays} Earth days` :
                      `${(PLANETS[userProfile.planet].orbitalPeriodEarthDays / 365.25).toFixed(1)} Earth years`}
                  </p>
                  <p className="text-gray-400 text-xs">{PLANETS[userProfile.planet].monthsPerYear} months per year</p>
                </div>
              </div>
              <div className="bg-purple-500/10 rounded-lg p-4 text-center">
                <p className="text-purple-200 text-sm">{compareTarget.planet}</p>
                <div className="mt-2 space-y-1">
                  <p className="text-white font-medium">
                    Day: {PLANETS[compareTarget.planet].dayLengthEarthHours < 24 ? 
                      `${PLANETS[compareTarget.planet].dayLengthEarthHours}h` : 
                      `${(PLANETS[compareTarget.planet].dayLengthEarthHours / 24).toFixed(1)} Earth days`}
                  </p>
                  <p className="text-white font-medium">
                    Year: {PLANETS[compareTarget.planet].orbitalPeriodEarthDays < 365 ? 
                      `${PLANETS[compareTarget.planet].orbitalPeriodEarthDays} Earth days` :
                      `${(PLANETS[compareTarget.planet].orbitalPeriodEarthDays / 365.25).toFixed(1)} Earth years`}
                  </p>
                  <p className="text-gray-400 text-xs">{PLANETS[compareTarget.planet].monthsPerYear} months per year</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Sync Windows with User's Planetary Time */}
        <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Clock className="w-5 h-5" />
              Perfect Sync Windows (Your {userProfile.planet} Time)
            </CardTitle>
            <p className="text-gray-400 text-sm">Optimal connection times shown in your planetary hours and calendar</p>
          </CardHeader>
          <CardContent>
            {syncWindows.length > 0 ? (
              <div className="space-y-4">
                {syncWindows.map((window, index) => {
                  const qualityData = getQualityIcon(window.quality);
                  const Icon = qualityData.icon;
                  
                  return (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border transition-all ${getQualityColor(window.quality)} ${
                        window.quality === 'optimal' ? 'ring-2 ring-green-500/50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Icon className="w-5 h-5" />
                          <div>
                            <p className="font-medium">
                              Sync Window #{index + 1}
                            </p>
                            <p className="text-xs opacity-80 capitalize">
                              {window.quality} alignment • {formatPlanetaryHours(window.durationInUserPlanetaryHours)} duration
                            </p>
                          </div>
                        </div>
                        <Badge className={`${getQualityColor(window.quality)} border-0 text-xs`}>
                          {qualityData.emoji} {window.quality.toUpperCase()}
                        </Badge>
                      </div>

                      {/* Earliest Start Time */}
                      <div className="bg-white/5 rounded-lg p-3 mb-3">
                        <p className="text-gray-300 text-xs font-medium mb-1">📅 Earliest Connection Time</p>
                        <p className="text-white font-medium">{window.earliestDateTime}</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-blue-500/10 rounded-lg p-3">
                          <p className="text-blue-200 text-xs font-medium mb-2">Your {userProfile.planet} Window</p>
                          <div className="space-y-2">
                            <div>
                              <p className="text-blue-100 text-xs">Start:</p>
                              <p className="text-white font-mono text-sm">{window.userPlanetaryStartDateTime}</p>
                            </div>
                            <div>
                              <p className="text-blue-100 text-xs">End:</p>
                              <p className="text-white font-mono text-sm">{window.userPlanetaryEndDateTime}</p>
                            </div>
                            <div className="text-center bg-blue-600/20 rounded px-2 py-1">
                              <p className="text-blue-100 text-xs">Duration: {formatPlanetaryHours(window.durationInUserPlanetaryHours)}</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-purple-500/10 rounded-lg p-3">
                          <p className="text-purple-200 text-xs font-medium mb-2">{compareTarget.planet} Window</p>
                          <div className="space-y-2">
                            <div>
                              <p className="text-purple-100 text-xs">Start:</p>
                              <p className="text-white font-mono text-sm">{window.partnerPlanetaryStartDateTime}</p>
                            </div>
                            <div>
                              <p className="text-purple-100 text-xs">End:</p>
                              <p className="text-white font-mono text-sm">{window.partnerPlanetaryEndDateTime}</p>
                            </div>
                            <div className="text-center bg-purple-600/20 rounded px-2 py-1">
                              <p className="text-purple-100 text-xs">Synchronized Connection</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-6">
                <Moon className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                <p className="text-gray-400">No overlapping awake windows found in the next 2 {userProfile.planet} days.</p>
                <p className="text-gray-500 text-sm mt-2">Your sleep cycles don't align right now, but cosmic timing changes!</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Current Status */}
        <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30">
          <CardContent className="p-4">
            <div className="text-center mb-4">
              <h3 className="text-lg font-medium text-white mb-2">Current Status</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-blue-500/10 rounded-lg p-3 text-center">
                <p className="text-blue-200 text-sm">You</p>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {userProfile.sleepSchedule.currentPhase === 'awake' ? (
                    <>
                      <Sun className="w-4 h-4" />
                      <p className="text-white font-medium">Awake</p>
                    </>
                  ) : (
                    <>
                      <Bed className="w-4 h-4" />
                      <p className="text-white font-medium">Sleeping</p>
                    </>
                  )}
                </div>
                <p className="text-gray-400 text-xs">{userProfile.planet} time</p>
              </div>
              <div className="bg-purple-500/10 rounded-lg p-3 text-center">
                <p className="text-purple-200 text-sm">{compareTarget.planet}</p>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {compareTarget.sleepSchedule.currentPhase === 'awake' ? (
                    <>
                      <Sun className="w-4 h-4" />
                      <p className="text-white font-medium">Awake</p>
                    </>
                  ) : (
                    <>
                      <Bed className="w-4 h-4" />
                      <p className="text-white font-medium">Sleeping</p>
                    </>
                  )}
                </div>
                <p className="text-gray-400 text-xs">{compareTarget.planet} time</p>
              </div>
            </div>
            
            <Button 
              variant="outline"
              className="w-full border-purple-500/30 text-purple-200 hover:bg-purple-500/20"
            >
              <Bell className="w-4 h-4 mr-2" />
              Set overlap reminder
            </Button>
          </CardContent>
        </Card>

        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg p-4 text-center">
          <p className="text-blue-200 text-sm">
            💫 <strong>Cosmic Tip:</strong> All sync windows are calculated in your {userProfile.planet} planetary hours and calendar system. 
            Connection times are optimized for your natural planetary rhythm while synchronized across worlds!
          </p>
        </div>
      </div>
    </div>
  );
}