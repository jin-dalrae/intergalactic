import React from "react";
import { Button } from "./ui/button";
import { Screen } from "../App";
import { Globe, ArrowRightLeft, Shuffle, User } from "lucide-react";

interface BottomNavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  currentScreen,
  onNavigate,
}) => {
  const navItems = [
    {
      id: "converter" as Screen,
      icon: Globe,
      label: "Clocks",
      activeColor: "text-purple-400",
      inactiveColor: "text-gray-400",
    },
    {
      id: "compare" as Screen,
      icon: ArrowRightLeft,
      label: "Overlap",
      activeColor: "text-blue-400",
      inactiveColor: "text-gray-400",
    },
    {
      id: "daySwitcher" as Screen,
      icon: Shuffle,
      label: "Switcher",
      activeColor: "text-emerald-400",
      inactiveColor: "text-gray-400",
    },
    {
      id: "profile" as Screen,
      icon: User,
      label: "Profile",
      activeColor: "text-green-400",
      inactiveColor: "text-gray-400",
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-t border-purple-500/20 shadow-lg shadow-purple-500/10">
      <div className="flex items-center justify-around py-2 px-4 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = currentScreen === item.id;

          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1 h-auto py-2 px-3 hover:bg-white/5 ${
                active ? "bg-white/10" : ""
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  active ? item.activeColor : item.inactiveColor
                }`}
              />
              <span
                className={`text-xs ${
                  active ? item.activeColor : item.inactiveColor
                }`}
              >
                {item.label}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export const useShowBottomNav = (currentScreen: Screen): boolean => {
  const hideNavScreens: Screen[] = ["welcome", "setup"];
  return !hideNavScreens.includes(currentScreen);
};