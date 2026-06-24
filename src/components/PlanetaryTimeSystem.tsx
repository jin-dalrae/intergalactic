// Planetary Time System for CosmicSync
// All planetary years start from 2000/01/01 00:00 Earth time as epoch

export interface PlanetaryData {
  name: string;
  orbitalPeriodDays: number; // How many Earth days for one orbit around the sun
  dayLengthHours: number; // How many Earth hours for one planetary day
  timeZones: {
    name: string;
    offset: number; // Hours offset from planet's prime meridian
    longitude: number;
  }[];
}

export interface PlanetaryDateTime {
  planetYear: number; // Years since 2000/01/01
  planetDay: number; // Days within the current planetary year (0-based)
  planetHour: number; // Hours within the current planetary day (0-23, Earth hours)
  planetMinute: number; // Minutes within the current hour
  earthDateTime: Date; // Corresponding Earth time
  formatted: string; // Human readable format
}

export interface ChatWindow {
  startTime: PlanetaryDateTime;
  endTime: PlanetaryDateTime;
  durationHours: number;
  timeUntilStart: {
    days: number;
    hours: number;
    minutes: number;
    totalMinutes: number;
  };
  isActive: boolean;
}

// Planetary data with orbital periods and day lengths
export const PLANETARY_DATA: { [planet: string]: PlanetaryData } = {
  Mercury: {
    name: 'Mercury',
    orbitalPeriodDays: 88, // 88 Earth days per Mercury year
    dayLengthHours: 1407.6, // 58.6 Earth days per Mercury day
    timeZones: [
      { name: 'Mercury Prime', offset: 0, longitude: 0 },
      { name: 'Caloris Basin', offset: 352, longitude: 90 }, // ~2 weeks offset
      { name: 'Dark Side Central', offset: -352, longitude: -90 },
      { name: 'Twilight Zone', offset: 176, longitude: 45 }
    ]
  },
  Venus: {
    name: 'Venus',
    orbitalPeriodDays: 225, // 225 Earth days per Venus year
    dayLengthHours: 5832, // 243 Earth days per Venus day (retrograde)
    timeZones: [
      { name: 'Venus Prime', offset: 0, longitude: 0 },
      { name: 'Cloud City Alpha', offset: 1458, longitude: 90 }, // ~2 months offset
      { name: 'Ishtar Terra', offset: -1458, longitude: -90 },
      { name: 'Maxwell Montes', offset: 729, longitude: 45 }
    ]
  },
  Earth: {
    name: 'Earth',
    orbitalPeriodDays: 365.25, // Standard Earth year
    dayLengthHours: 24, // Standard Earth day
    timeZones: [
      { name: 'GMT', offset: 0, longitude: 0 },
      { name: 'EST', offset: -5, longitude: -75 },
      { name: 'PST', offset: -8, longitude: -120 },
      { name: 'JST', offset: 9, longitude: 135 }
    ]
  },
  Mars: {
    name: 'Mars',
    orbitalPeriodDays: 687, // 687 Earth days per Mars year
    dayLengthHours: 24.6, // Mars sol
    timeZones: [
      { name: 'Mars Central', offset: 0, longitude: 0 },
      { name: 'Olympus West', offset: -6, longitude: -90 },
      { name: 'Valles East', offset: 6, longitude: 120 },
      { name: 'Polar North', offset: -12, longitude: -180 }
    ]
  },
  Jupiter: {
    name: 'Jupiter',
    orbitalPeriodDays: 4333, // ~12 Earth years per Jupiter year
    dayLengthHours: 9.9, // Fast rotation
    timeZones: [
      { name: 'Great Red Spot', offset: 0, longitude: 0 },
      { name: 'Europa Station', offset: 2, longitude: 60 },
      { name: 'Io Base', offset: -3, longitude: -90 },
      { name: 'Ganymede Hub', offset: 5, longitude: 120 }
    ]
  },
  Saturn: {
    name: 'Saturn',
    orbitalPeriodDays: 10759, // ~29 Earth years per Saturn year
    dayLengthHours: 10.7, // Fast rotation
    timeZones: [
      { name: 'Ring Central', offset: 0, longitude: 0 },
      { name: 'Titan Station', offset: 3, longitude: 90 },
      { name: 'Enceladus Base', offset: -3, longitude: -60 },
      { name: 'Cassini Division', offset: 5, longitude: 150 }
    ]
  },
  Uranus: {
    name: 'Uranus',
    orbitalPeriodDays: 30687, // ~84 Earth years per Uranus year
    dayLengthHours: 17.2, // Tilted rotation
    timeZones: [
      { name: 'Uranus Prime', offset: 0, longitude: 0 },
      { name: 'Miranda Station', offset: 4, longitude: 90 },
      { name: 'Ariel Base', offset: -4, longitude: -90 },
      { name: 'Titania Hub', offset: 9, longitude: 180 }
    ]
  },
  Neptune: {
    name: 'Neptune',
    orbitalPeriodDays: 60190, // ~165 Earth years per Neptune year
    dayLengthHours: 16.1, // Windy rotation
    timeZones: [
      { name: 'Neptune Central', offset: 0, longitude: 0 },
      { name: 'Triton Station', offset: 4, longitude: 90 },
      { name: 'Storm Eye', offset: -4, longitude: -90 },
      { name: 'Deep Current', offset: 8, longitude: 180 }
    ]
  }
};

// Epoch: 2000/01/01 00:00:00 UTC
const COSMIC_EPOCH = new Date('2000-01-01T00:00:00.000Z');

export class PlanetaryTimeSystem {
  static getCurrentEarthTime(): Date {
    return new Date();
  }

  static getEarthDaysSinceEpoch(earthTime: Date = new Date()): number {
    const millisecondsSinceEpoch = earthTime.getTime() - COSMIC_EPOCH.getTime();
    return millisecondsSinceEpoch / (1000 * 60 * 60 * 24);
  }

  static calculatePlanetaryDateTime(planet: string, timeZone: string = '', earthTime: Date = new Date()): PlanetaryDateTime {
    const planetData = PLANETARY_DATA[planet];
    if (!planetData) {
      throw new Error(`Unknown planet: ${planet}`);
    }

    const earthDaysSinceEpoch = this.getEarthDaysSinceEpoch(earthTime);
    
    // Calculate planetary years since epoch
    const planetYearsFloat = earthDaysSinceEpoch / planetData.orbitalPeriodDays;
    const planetYear = Math.floor(planetYearsFloat);
    
    // Calculate days within the current planetary year
    const daysIntoCurrentYear = (planetYearsFloat - planetYear) * planetData.orbitalPeriodDays;
    const planetDay = Math.floor(daysIntoCurrentYear);
    
    // Calculate hours within the current planetary day
    const earthHoursSinceEpoch = earthDaysSinceEpoch * 24;
    const planetDaysFloat = earthHoursSinceEpoch / planetData.dayLengthHours;
    const hoursIntoCurrentDay = (planetDaysFloat - Math.floor(planetDaysFloat)) * 24;
    
    // Apply timezone offset if specified
    let adjustedHours = hoursIntoCurrentDay;
    if (timeZone) {
      const tz = planetData.timeZones.find(tz => tz.name === timeZone);
      if (tz) {
        adjustedHours += tz.offset;
        if (adjustedHours < 0) adjustedHours += 24;
        if (adjustedHours >= 24) adjustedHours -= 24;
      }
    }
    
    const planetHour = Math.floor(adjustedHours);
    const planetMinute = Math.floor((adjustedHours - planetHour) * 60);
    
    const formatted = this.formatPlanetaryDateTime(planet, planetYear, planetDay, planetHour, planetMinute);
    
    return {
      planetYear: planetYear + 2000, // Add base year
      planetDay,
      planetHour,
      planetMinute,
      earthDateTime: earthTime,
      formatted
    };
  }

  static formatPlanetaryDateTime(planet: string, year: number, day: number, hour: number, minute: number): string {
    const yearStr = (year + 2000).toString();
    const dayStr = day.toString().padStart(3, '0');
    const hourStr = hour.toString().padStart(2, '0');
    const minStr = minute.toString().padStart(2, '0');
    
    return `${planet.charAt(0)}Y${yearStr} D${dayStr} ${hourStr}:${minStr}`;
  }

  static calculateOptimalChatWindows(
    userPlanet: string, 
    userTimeZone: string,
    userSleepSchedule: {
      hoursUntilSleep: number;
      sleepDurationHours: number;
      awakeDurationHours: number;
      currentPhase: 'awake' | 'sleeping';
    },
    matchPlanet: string,
    matchTimeZone: string,
    matchSleepSchedule: {
      hoursUntilSleep: number;
      sleepDurationHours: number;
      awakeDurationHours: number;
      currentPhase: 'awake' | 'sleeping';
    }
  ): ChatWindow[] {
    const windows: ChatWindow[] = [];
    const currentTime = new Date();
    
    // Look ahead 7 planetary days for each user's planet
    const lookAheadHours = Math.max(
      PLANETARY_DATA[userPlanet]?.dayLengthHours * 7 || 168,
      PLANETARY_DATA[matchPlanet]?.dayLengthHours * 7 || 168
    );
    
    // Calculate sleep cycles for both users over the next week
    const userCycles = this.generateSleepCycles(userPlanet, userTimeZone, userSleepSchedule, lookAheadHours);
    const matchCycles = this.generateSleepCycles(matchPlanet, matchTimeZone, matchSleepSchedule, lookAheadHours);
    
    // Find overlapping awake periods
    for (const userAwake of userCycles) {
      for (const matchAwake of matchCycles) {
        const overlapStart = Math.max(userAwake.start.getTime(), matchAwake.start.getTime());
        const overlapEnd = Math.min(userAwake.end.getTime(), matchAwake.end.getTime());
        
        if (overlapStart < overlapEnd) {
          const durationHours = (overlapEnd - overlapStart) / (1000 * 60 * 60);
          
          // Only include windows that are at least 1 hour long
          if (durationHours >= 1) {
            const startTime = this.calculatePlanetaryDateTime(userPlanet, userTimeZone, new Date(overlapStart));
            const endTime = this.calculatePlanetaryDateTime(userPlanet, userTimeZone, new Date(overlapEnd));
            
            const timeUntilStart = this.calculateTimeUntil(new Date(overlapStart));
            
            windows.push({
              startTime,
              endTime,
              durationHours: Math.round(durationHours * 10) / 10,
              timeUntilStart,
              isActive: overlapStart <= currentTime.getTime() && currentTime.getTime() <= overlapEnd
            });
          }
        }
      }
    }
    
    // Sort by start time and limit to next 10 windows
    return windows
      .sort((a, b) => a.startTime.earthDateTime.getTime() - b.startTime.earthDateTime.getTime())
      .slice(0, 10);
  }

  private static generateSleepCycles(
    planet: string,
    timeZone: string,
    sleepSchedule: {
      hoursUntilSleep: number;
      sleepDurationHours: number;
      awakeDurationHours: number;
      currentPhase: 'awake' | 'sleeping';
    },
    lookAheadHours: number
  ): { start: Date; end: Date }[] {
    const cycles: { start: Date; end: Date }[] = [];
    const currentTime = new Date();
    
    let currentCycleStart = new Date(currentTime);
    
    // Adjust to current sleep cycle position
    if (sleepSchedule.currentPhase === 'awake') {
      // Currently awake, will sleep in hoursUntilSleep hours
      const awakePeriodEnd = new Date(currentTime.getTime() + sleepSchedule.hoursUntilSleep * 60 * 60 * 1000);
      cycles.push({
        start: new Date(currentTime),
        end: awakePeriodEnd
      });
      currentCycleStart = new Date(awakePeriodEnd.getTime() + sleepSchedule.sleepDurationHours * 60 * 60 * 1000);
    } else {
      // Currently sleeping, will wake in hoursUntilSleep hours
      currentCycleStart = new Date(currentTime.getTime() + sleepSchedule.hoursUntilSleep * 60 * 60 * 1000);
    }
    
    // Generate future awake periods
    let totalHoursGenerated = sleepSchedule.currentPhase === 'awake' ? sleepSchedule.hoursUntilSleep : 0;
    
    while (totalHoursGenerated < lookAheadHours) {
      const awakePeriodEnd = new Date(currentCycleStart.getTime() + sleepSchedule.awakeDurationHours * 60 * 60 * 1000);
      
      cycles.push({
        start: new Date(currentCycleStart),
        end: awakePeriodEnd
      });
      
      // Move to next cycle
      currentCycleStart = new Date(awakePeriodEnd.getTime() + sleepSchedule.sleepDurationHours * 60 * 60 * 1000);
      totalHoursGenerated += sleepSchedule.awakeDurationHours + sleepSchedule.sleepDurationHours;
    }
    
    return cycles;
  }

  private static calculateTimeUntil(futureTime: Date): {
    days: number;
    hours: number;
    minutes: number;
    totalMinutes: number;
  } {
    const now = new Date();
    const diffMs = futureTime.getTime() - now.getTime();
    
    if (diffMs <= 0) {
      return { days: 0, hours: 0, minutes: 0, totalMinutes: 0 };
    }
    
    const totalMinutes = Math.floor(diffMs / (1000 * 60));
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    const minutes = totalMinutes % 60;
    
    return { days, hours, minutes, totalMinutes };
  }

  static formatTimeUntil(timeUntil: { days: number; hours: number; minutes: number }): string {
    if (timeUntil.days > 0) {
      return `${timeUntil.days}d ${timeUntil.hours}h ${timeUntil.minutes}m`;
    } else if (timeUntil.hours > 0) {
      return `${timeUntil.hours}h ${timeUntil.minutes}m`;
    } else {
      return `${timeUntil.minutes}m`;
    }
  }

  static formatChatWindow(window: ChatWindow, userPlanet: string): string {
    const start = window.startTime.formatted;
    const end = window.endTime.formatted;
    const duration = window.durationHours;
    const timeUntil = this.formatTimeUntil(window.timeUntilStart);
    
    if (window.isActive) {
      return `🟢 ACTIVE NOW - ${start} to ${end} (${duration}h) on ${userPlanet}`;
    } else {
      return `⏰ ${start} to ${end} (${duration}h) - in ${timeUntil}`;
    }
  }
}