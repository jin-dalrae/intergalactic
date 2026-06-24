import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PlanetTarget, UserProfile } from '../App';
import { User, MapPin, Clock, Settings, ArrowLeft, Bed } from 'lucide-react';
import { PlanetaryTimeDisplay } from './PlanetaryTimeDisplay';

interface ProfileSettingsProps {
  userProfile: UserProfile | null;
  compareTarget: PlanetTarget | null;
  onBack: () => void;
  onEditSettings: () => void;
}

export function ProfileSettings({
  userProfile,
  compareTarget,
  onBack,
  onEditSettings,
}: ProfileSettingsProps) {
  if (!userProfile) return null;

  return (
    <div className="size-full flex flex-col text-white overflow-y-auto pb-24">
      <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30 rounded-none border-x-0 border-t-0 mb-4">
        <CardHeader className="p-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={onBack}
              variant="ghost"
              size="sm"
              className="text-purple-200 hover:text-white hover:bg-purple-500/20"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h2 className="text-xl font-bold text-white">{userProfile.username}</h2>
              <p className="text-gray-400 text-sm">{userProfile.planet} · {userProfile.timeZone}</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="flex-1 p-4 space-y-4 max-w-4xl mx-auto w-full">
        <PlanetaryTimeDisplay
          planetName={userProfile.planet}
          timeZone={userProfile.timeZone}
          size="lg"
        />

        <Card className="bg-black/40 backdrop-blur-sm border-purple-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2 text-base">
              <MapPin className="w-4 h-4" />
              Home planet
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-gray-300">Planet: <span className="text-white">{userProfile.planet}</span></p>
            <p className="text-gray-300">Timezone: <span className="text-white">{userProfile.timeZone}</span></p>
            <p className="text-gray-300">Longitude: <span className="text-white">{userProfile.longitude}°</span></p>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-sm border-purple-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2 text-base">
              <Bed className="w-4 h-4" />
              Sleep schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="text-gray-300">
              Status: <span className="text-white capitalize">{userProfile.sleepSchedule.currentPhase}</span>
            </p>
            <p className="text-gray-300">
              Awake: <span className="text-white">{userProfile.sleepSchedule.awakeDurationHours}h</span>
            </p>
            <p className="text-gray-300">
              Sleep: <span className="text-white">{userProfile.sleepSchedule.sleepDurationHours}h</span>
            </p>
            <p className="text-gray-300">
              Best overlap window: <span className="text-white">{userProfile.bestChatTime}</span>
            </p>
          </CardContent>
        </Card>

        {compareTarget && (
          <Card className="bg-black/40 backdrop-blur-sm border-blue-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2 text-base">
                <Clock className="w-4 h-4" />
                Compare target
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <p className="text-gray-300">
                Currently comparing with{' '}
                <span className="text-white">{compareTarget.planet} ({compareTarget.timeZone})</span>
              </p>
            </CardContent>
          </Card>
        )}

        <Button
          onClick={onEditSettings}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
        >
          <Settings className="w-4 h-4 mr-2" />
          Edit planet & schedule
        </Button>
      </div>
    </div>
  );
}