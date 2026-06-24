import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { PlanetTarget, UserProfile } from '../App';
import { Clock, Sun, Moon, Bed, Coffee, Zap, Bell } from 'lucide-react';
import { PlanetaryTimeDisplay } from './PlanetaryTimeDisplay';
import { PLANETS, PlanetaryTimeSystem } from './PlanetaryDateTimeSystem';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface DaySwitcherDashboardProps {
  userProfile: UserProfile | null;
  compareTarget: PlanetTarget | null;
  onCompareTargetChange: (target: PlanetTarget) => void;
}

const getTimelineForPlanet = (planet: string) => {
  const isMars = planet === 'Mars';
  return [
    { time: isMars ? '06:00' : '06:30', event: 'Sunrise', type: 'cultural', icon: Sun },
    { time: isMars ? '08:00' : '08:00', event: 'Morning meal', type: 'biological', icon: Coffee },
    { time: isMars ? '12:00' : '12:30', event: 'Peak work window', type: 'productive', icon: Zap },
    { time: isMars ? '18:00' : '18:30', event: 'Evening wind-down', type: 'social', icon: Coffee },
    { time: isMars ? '22:30' : '23:00', event: 'Sleep cycle begins', type: 'rest', icon: Bed },
  ];
};

export function DaySwitcherDashboard({
  userProfile,
  compareTarget,
  onCompareTargetChange,
}: DaySwitcherDashboardProps) {
  const [followingActive, setFollowingActive] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    if (!compareTarget) return;
    const update = () => {
      const planetary = PlanetaryTimeSystem.getCurrentPlanetaryTime(
        compareTarget.planet,
        compareTarget.timeZone
      );
      setCurrentTime(
        `${String(planetary.hour).padStart(2, '0')}:${String(planetary.minute).padStart(2, '0')}`
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [compareTarget]);

  if (!compareTarget || !userProfile) return null;

  const timelineEvents = getTimelineForPlanet(compareTarget.planet);
  const currentEvent = timelineEvents.find((e) => e.time === currentTime) ?? timelineEvents[1];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'cultural': return 'bg-orange-500/20 text-orange-200';
      case 'biological': return 'bg-green-500/20 text-green-200';
      case 'productive': return 'bg-blue-500/20 text-blue-200';
      case 'social': return 'bg-pink-500/20 text-pink-200';
      case 'rest': return 'bg-gray-500/20 text-gray-300';
      default: return 'bg-white/10 text-white';
    }
  };

  return (
    <div className="size-full flex flex-col text-white overflow-y-auto pb-24">
      <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30 rounded-none border-x-0 border-t-0 mb-4">
        <CardHeader className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl text-white flex items-center gap-2">
                <Moon className="w-5 h-5 text-purple-300" />
                Day Switcher
              </CardTitle>
              <p className="text-gray-400 text-sm">
                Living on {userProfile.planet}, following {compareTarget.planet}'s rhythm
              </p>
            </div>
            <Badge className="bg-green-500/20 text-green-200 border-green-500/30">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2" />
              ACTIVE
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="flex-1 p-4 space-y-6 max-w-4xl mx-auto w-full">
        <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30">
          <CardContent className="p-4">
            <p className="text-purple-200 text-sm mb-3">Follow planet</p>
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

        <PlanetaryTimeDisplay
          planetName={compareTarget.planet}
          timeZone={compareTarget.timeZone}
          size="lg"
        />

        <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30">
          <CardContent className="p-4">
            <div className="text-center mb-4">
              <h3 className="text-lg font-medium text-white mb-1">Right now on {compareTarget.planet}</h3>
              <p className="text-2xl font-bold text-orange-300 font-mono">{currentTime}</p>
              <p className="text-orange-200 text-sm">{compareTarget.timeZone}</p>
            </div>

            <div className="bg-orange-500/20 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Sun className="w-5 h-5 text-orange-300" />
                <span className="text-orange-200 font-medium">Current phase</span>
              </div>
              <p className="text-white">{currentEvent.event}</p>
              <p className="text-orange-100 text-sm mt-2">
                Day length: {PLANETS[compareTarget.planet].dayLengthEarthHours}h Earth time
              </p>
            </div>

            <Button
              onClick={() => setFollowingActive(!followingActive)}
              className={`w-full ${
                followingActive
                  ? 'bg-red-500/20 border-red-500/30 text-red-300 hover:bg-red-500/30'
                  : 'bg-green-500/20 border-green-500/30 text-green-300 hover:bg-green-500/30'
              }`}
              variant="outline"
            >
              <Bell className="w-4 h-4 mr-2" />
              {followingActive ? 'Stop notifications' : 'Notify me on phase changes'}
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="w-5 h-5" />
              {compareTarget.planet} day timeline
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {timelineEvents.map((event, index) => {
                const Icon = event.icon;
                const isCurrent = event.time === currentTime;
                return (
                  <div
                    key={index}
                    className={`p-4 border-l-4 ${
                      isCurrent
                        ? 'bg-orange-500/20 border-orange-500'
                        : 'bg-white/5 border-gray-600'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="w-5 h-5 text-purple-300 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white font-medium font-mono">{event.time}</span>
                          {isCurrent && <span className="text-xs text-orange-300">LIVE</span>}
                        </div>
                        <p className="text-white text-sm">{event.event}</p>
                      </div>
                      <Badge className={`text-xs ${getEventTypeColor(event.type)}`}>
                        {event.type}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}