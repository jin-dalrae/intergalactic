import React, { useState } from "react";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { SignUpScreen } from "./components/SignUpScreen";
import { TimeConverter } from "./components/TimeConverter";
import { BestTimeConnect } from "./components/BestTimeConnect";
import { DaySwitcherDashboard } from "./components/DaySwitcherDashboard";
import { ProfileSettings } from "./components/ProfileSettings";
import { CosmicBackground } from "./components/CosmicBackground";
import { BottomNavigation, useShowBottomNav } from "./components/BottomNavigation";
import exampleImage from "figma:asset/9a4ff528c7b643900504a960a8d17693659aab9e.png";

export type Screen =
  | "welcome"
  | "setup"
  | "converter"
  | "compare"
  | "daySwitcher"
  | "profile";

export interface SleepSchedule {
  hoursUntilSleep: number;
  sleepDurationHours: number;
  awakeDurationHours: number;
  currentPhase: "awake" | "sleeping";
  deviceTimeAtSetup: string;
}

export interface UserProfile {
  id: string;
  username: string;
  planet: string;
  longitude: number;
  timeZone: string;
  localTime: string;
  sleepSchedule: SleepSchedule;
  bestChatTime: string;
}

export interface PlanetTarget {
  planet: string;
  timeZone: string;
  sleepSchedule: SleepSchedule;
}

const DEFAULT_COMPARE_TARGETS: Record<string, PlanetTarget> = {
  Earth: {
    planet: "Mars",
    timeZone: "Mars Central",
    sleepSchedule: {
      hoursUntilSleep: 6,
      sleepDurationHours: 8,
      awakeDurationHours: 16,
      currentPhase: "awake",
      deviceTimeAtSetup: "00:00",
    },
  },
  Mars: {
    planet: "Earth",
    timeZone: "UTC",
    sleepSchedule: {
      hoursUntilSleep: 8,
      sleepDurationHours: 8,
      awakeDurationHours: 16,
      currentPhase: "awake",
      deviceTimeAtSetup: "00:00",
    },
  },
};

export function getDefaultCompareTarget(homePlanet: string): PlanetTarget {
  return (
    DEFAULT_COMPARE_TARGETS[homePlanet] ?? {
      planet: homePlanet === "Earth" ? "Mars" : "Earth",
      timeZone: homePlanet === "Earth" ? "Mars Central" : "UTC",
      sleepSchedule: {
        hoursUntilSleep: 8,
        sleepDurationHours: 8,
        awakeDurationHours: 16,
        currentPhase: "awake",
        deviceTimeAtSetup: "00:00",
      },
    }
  );
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [compareTarget, setCompareTarget] = useState<PlanetTarget | null>(null);

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const showBottomNav = useShowBottomNav(currentScreen);

  const renderScreen = () => {
    switch (currentScreen) {
      case "welcome":
        return (
          <WelcomeScreen
            onGetStarted={() => navigateToScreen("setup")}
          />
        );
      case "setup":
        return (
          <SignUpScreen
            onProfileCreated={(profile) => {
              setUserProfile(profile);
              setCompareTarget(getDefaultCompareTarget(profile.planet));
              navigateToScreen("converter");
            }}
          />
        );
      case "converter":
        return (
          <TimeConverter
            userProfile={userProfile}
            compareTarget={compareTarget}
            onCompare={() => navigateToScreen("compare")}
          />
        );
      case "compare":
        return (
          <BestTimeConnect
            userProfile={userProfile}
            compareTarget={compareTarget}
            onCompareTargetChange={setCompareTarget}
          />
        );
      case "daySwitcher":
        return (
          <DaySwitcherDashboard
            userProfile={userProfile}
            compareTarget={compareTarget}
            onCompareTargetChange={setCompareTarget}
          />
        );
      case "profile":
        return (
          <ProfileSettings
            userProfile={userProfile}
            compareTarget={compareTarget}
            onBack={() => navigateToScreen("converter")}
            onEditSettings={() => navigateToScreen("setup")}
          />
        );
      default:
        return (
          <WelcomeScreen
            onGetStarted={() => navigateToScreen("setup")}
          />
        );
    }
  };

  return (
    <div className="min-h-screen relative">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: `url(${exampleImage})` }}
      />

      <div className="fixed inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30 z-10" />

      <div className="fixed inset-0 z-20">
        <CosmicBackground intensity="medium" />
      </div>

      <div className="relative z-30 min-h-screen backdrop-blur-[0.5px]">
        {renderScreen()}
      </div>

      {showBottomNav && (
        <BottomNavigation
          currentScreen={currentScreen}
          onNavigate={navigateToScreen}
        />
      )}
    </div>
  );
}