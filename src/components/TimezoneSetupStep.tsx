import React from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, User, Activity, Bed } from 'lucide-react';
import { PlanetaryTimeDisplay } from './PlanetaryTimeDisplay';

interface TimezoneSetupStepProps {
  onBack: () => void;
  selectedPlanet: string;
  selectedTimeZone: { name: string; offset: number; longitude: number } | null;
  username: string;
  setUsername: React.Dispatch<React.SetStateAction<string>>;
  currentDeviceTime: string;
  getPlanetDayLength: () => string;
  currentPhase: 'awake' | 'sleeping';
  setCurrentPhase: React.Dispatch<React.SetStateAction<'awake' | 'sleeping'>>;
  hoursUntilSleep: number;
  setHoursUntilSleep: React.Dispatch<React.SetStateAction<number>>;
  sleepDurationHours: number;
  setSleepDurationHours: React.Dispatch<React.SetStateAction<number>>;
  awakeDurationHours: number;
  setAwakeDurationHours: React.Dispatch<React.SetStateAction<number>>;
  getMaxAwakeHours: () => number;
  getMaxSleepHours: () => number;
  calculateBestChatTime: (hoursUntilSleep: number, sleepDuration: number, awakeDuration: number) => string;
  handleSubmit: () => void;
  planets: any[];
}

export function TimezoneSetupStep({
  onBack,
  selectedPlanet,
  selectedTimeZone,
  username,
  setUsername,
  currentDeviceTime,
  getPlanetDayLength,
  currentPhase,
  setCurrentPhase,
  hoursUntilSleep,
  setHoursUntilSleep,
  sleepDurationHours,
  setSleepDurationHours,
  awakeDurationHours,
  setAwakeDurationHours,
  getMaxAwakeHours,
  getMaxSleepHours,
  calculateBestChatTime,
  handleSubmit,
  planets
}: TimezoneSetupStepProps) {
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
            onClick={onBack}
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
