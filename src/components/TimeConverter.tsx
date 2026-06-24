import React from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { PlanetTarget, UserProfile } from "../App";
import { Clock, Globe, ArrowRightLeft } from "lucide-react";
import { PlanetaryTimeDisplay, TimeDifferenceDisplay } from "./PlanetaryTimeDisplay";
import { PLANETS } from "./PlanetaryDateTimeSystem";

interface TimeConverterProps {
  userProfile: UserProfile | null;
  compareTarget: PlanetTarget | null;
  onCompare: () => void;
}

export function TimeConverter({
  userProfile,
  compareTarget,
  onCompare,
}: TimeConverterProps) {
  if (!userProfile) return null;

  const otherPlanets = Object.keys(PLANETS).filter(
    (name) => name !== userProfile.planet
  );

  return (
    <div className="size-full flex flex-col text-white overflow-y-auto pb-24">
      <Card className="bg-black/60 backdrop-blur-sm border-purple-500/30 rounded-none border-x-0 border-t-0 mb-4">
        <CardHeader className="p-4">
          <CardTitle className="text-xl text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-300" />
            Planetary Time Converter
          </CardTitle>
          <p className="text-gray-400 text-sm">
            {userProfile.username} · {userProfile.planet} ({userProfile.timeZone})
          </p>
        </CardHeader>
      </Card>

      <div className="flex-1 p-4 space-y-6 max-w-4xl mx-auto w-full">
        <PlanetaryTimeDisplay
          planetName={userProfile.planet}
          timeZone={userProfile.timeZone}
          size="lg"
        />

        {compareTarget && (
          <TimeDifferenceDisplay
            userPlanet={userProfile.planet}
            userTimeZone={userProfile.timeZone}
            matchPlanet={compareTarget.planet}
            matchTimeZone={compareTarget.timeZone}
          />
        )}

        <div>
          <h3 className="text-purple-200 text-sm mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            All planetary clocks
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {otherPlanets.map((planetName) => {
              const planet = PLANETS[planetName];
              const timeZone = planet.timeZones[0];
              return (
                <PlanetaryTimeDisplay
                  key={planetName}
                  planetName={planetName}
                  timeZone={timeZone}
                  size="sm"
                />
              );
            })}
          </div>
        </div>

        <Button
          onClick={onCompare}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
        >
          <ArrowRightLeft className="w-4 h-4 mr-2" />
          Find overlap with {compareTarget?.planet ?? "another planet"}
        </Button>
      </div>
    </div>
  );
}