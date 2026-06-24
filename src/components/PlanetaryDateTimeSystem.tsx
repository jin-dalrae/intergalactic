import React from 'react';

export interface PlanetaryData {
  name: string;
  orbitalPeriodEarthDays: number; // How many Earth days = 1 planetary year
  dayLengthEarthHours: number; // How many Earth hours = 1 planetary day
  monthsPerYear: number; // Number of months in a planetary year
  timeZones: string[];
}

export const PLANETS: Record<string, PlanetaryData> = {
  Mercury: {
    name: 'Mercury',
    orbitalPeriodEarthDays: 88, // Mercury year = 88 Earth days
    dayLengthEarthHours: 1407.6, // Mercury day = ~59 Earth days
    monthsPerYear: 4, // Simplified 4 seasons
    timeZones: ['Mercury Central', 'Mercury North', 'Mercury South', 'Mercury Polar']
  },
  Venus: {
    name: 'Venus',
    orbitalPeriodEarthDays: 225, // Venus year = 225 Earth days  
    dayLengthEarthHours: 5832.5, // Venus day = ~243 Earth days (retrograde)
    monthsPerYear: 6,
    timeZones: ['Venus Highland', 'Venus Lowland', 'Venus Polar', 'Venus Central', 'Venus East', 'Venus West']
  },
  Earth: {
    name: 'Earth',
    orbitalPeriodEarthDays: 365.25, // Reference planet
    dayLengthEarthHours: 24,
    monthsPerYear: 12,
    timeZones: ['UTC', 'Pacific', 'Mountain', 'Central', 'Eastern', 'GMT']
  },
  Mars: {
    name: 'Mars',
    orbitalPeriodEarthDays: 687, // Mars year = 687 Earth days
    dayLengthEarthHours: 24.6, // Sol = 24h 37m
    monthsPerYear: 24, // Longer year, more months
    timeZones: ['Mars Central', 'Mars North', 'Mars South', 'Mars Polar', 'Mars East', 'Mars West']
  },
  Jupiter: {
    name: 'Jupiter',
    orbitalPeriodEarthDays: 4333, // Jupiter year = ~12 Earth years
    dayLengthEarthHours: 9.9, // Very fast rotation
    monthsPerYear: 48, // Long year, many seasons
    timeZones: ['Jupiter Central', 'Jupiter Storm Zone', 'Jupiter North', 'Jupiter South', 'Jupiter Equatorial']
  },
  Saturn: {
    name: 'Saturn',
    orbitalPeriodEarthDays: 10759, // Saturn year = ~29 Earth years
    dayLengthEarthHours: 10.7, // Fast rotation
    monthsPerYear: 60, // Very long year
    timeZones: ['Saturn Central', 'Saturn Ring Zone', 'Saturn North', 'Saturn South', 'Saturn Polar']
  },
  Uranus: {
    name: 'Uranus',
    orbitalPeriodEarthDays: 30687, // Uranus year = ~84 Earth years
    dayLengthEarthHours: 17.2, // Sideways rotation
    monthsPerYear: 84, // Extremely long year
    timeZones: ['Uranus Central', 'Uranus Polar', 'Uranus North', 'Uranus South', 'Uranus Equatorial']
  },
  Neptune: {
    name: 'Neptune',
    orbitalPeriodEarthDays: 60190, // Neptune year = ~165 Earth years
    dayLengthEarthHours: 16.1, // Fast rotation
    monthsPerYear: 165, // Incredibly long year
    timeZones: ['Neptune Central', 'Neptune Storm Zone', 'Neptune North', 'Neptune South', 'Neptune Deep']
  }
};

export interface PlanetaryDateTime {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  planetName: string;
  timeZone: string;
  earthReferenceTime: Date;
}

export class PlanetaryTimeSystem {
  private static EPOCH_START = new Date('0001-01-01T00:00:00Z'); // All planets started here

  /**
   * Converts Earth datetime to planetary datetime
   */
  static earthToPlanetary(earthDate: Date, planetName: string, timeZone: string): PlanetaryDateTime {
    const planet = PLANETS[planetName];
    if (!planet) throw new Error(`Unknown planet: ${planetName}`);

    // Calculate elapsed Earth days since epoch
    const earthDaysElapsed = (earthDate.getTime() - this.EPOCH_START.getTime()) / (1000 * 60 * 60 * 24);
    
    // Calculate planetary years elapsed
    const planetaryYearsElapsed = earthDaysElapsed / planet.orbitalPeriodEarthDays;
    
    // Calculate current planetary year (starting from year 1)
    const currentYear = Math.floor(planetaryYearsElapsed) + 1;
    
    // Calculate days into current planetary year
    const daysIntoCurrentYear = (planetaryYearsElapsed % 1) * planet.orbitalPeriodEarthDays;
    
    // Calculate months (simplified: equal months)
    const daysPerMonth = planet.orbitalPeriodEarthDays / planet.monthsPerYear;
    const currentMonth = Math.floor(daysIntoCurrentYear / daysPerMonth) + 1;
    
    // Calculate days into current month
    const daysIntoCurrentMonth = daysIntoCurrentYear % daysPerMonth;
    const currentDay = Math.floor(daysIntoCurrentMonth) + 1;
    
    // Calculate time within the day (based on planetary day length)
    const earthHoursElapsed = (earthDate.getTime() - this.EPOCH_START.getTime()) / (1000 * 60 * 60);
    const planetaryDaysElapsed = earthHoursElapsed / planet.dayLengthEarthHours;
    const hoursIntoCurrentDay = (planetaryDaysElapsed % 1) * 24; // 24-hour planetary days for simplicity
    
    const hour = Math.floor(hoursIntoCurrentDay);
    const minute = Math.floor((hoursIntoCurrentDay % 1) * 60);
    const second = Math.floor((((hoursIntoCurrentDay % 1) * 60) % 1) * 60);

    return {
      year: currentYear,
      month: Math.min(currentMonth, planet.monthsPerYear),
      day: Math.min(currentDay, Math.floor(daysPerMonth)),
      hour: Math.min(hour, 23),
      minute: Math.min(minute, 59),
      second: Math.min(second, 59),
      planetName,
      timeZone,
      earthReferenceTime: earthDate
    };
  }

  /**
   * Converts planetary datetime back to Earth datetime
   */
  static planetaryToEarth(planetaryDateTime: PlanetaryDateTime): Date {
    const planet = PLANETS[planetaryDateTime.planetName];
    if (!planet) throw new Error(`Unknown planet: ${planetaryDateTime.planetName}`);

    // Calculate total planetary days since epoch
    const yearsSinceEpoch = planetaryDateTime.year - 1;
    const monthsSinceStartOfYear = planetaryDateTime.month - 1;
    const daysSinceStartOfMonth = planetaryDateTime.day - 1;
    
    const daysPerMonth = planet.orbitalPeriodEarthDays / planet.monthsPerYear;
    
    const totalPlanetaryDays = 
      (yearsSinceEpoch * planet.orbitalPeriodEarthDays) + 
      (monthsSinceStartOfYear * daysPerMonth) + 
      daysSinceStartOfMonth;

    // Add time within the day
    const totalPlanetaryTime = totalPlanetaryDays + 
      (planetaryDateTime.hour / 24) + 
      (planetaryDateTime.minute / (24 * 60)) + 
      (planetaryDateTime.second / (24 * 60 * 60));

    // Convert to Earth time
    const earthDaysElapsed = totalPlanetaryTime * (planet.orbitalPeriodEarthDays / planet.orbitalPeriodEarthDays);
    const earthMilliseconds = earthDaysElapsed * 24 * 60 * 60 * 1000;
    
    return new Date(this.EPOCH_START.getTime() + earthMilliseconds);
  }

  /**
   * Formats planetary datetime as a readable string
   */
  static formatPlanetaryDateTime(dateTime: PlanetaryDateTime, format: 'full' | 'date' | 'time' = 'full'): string {
    const monthName = this.getMonthName(dateTime.month, dateTime.planetName);
    const formattedTime = `${String(dateTime.hour).padStart(2, '0')}:${String(dateTime.minute).padStart(2, '0')}`;
    
    switch (format) {
      case 'date':
        return `${monthName} ${dateTime.day}, Year ${dateTime.year}`;
      case 'time':
        return `${formattedTime} ${dateTime.timeZone}`;
      case 'full':
      default:
        return `${monthName} ${dateTime.day}, Year ${dateTime.year} at ${formattedTime} ${dateTime.timeZone}`;
    }
  }

  /**
   * Gets month name for a planet (simplified naming)
   */
  private static getMonthName(month: number, planetName: string): string {
    const monthNames: Record<string, string[]> = {
      Mercury: ['Sunrise', 'Midday', 'Sunset', 'Midnight'],
      Venus: ['Volcanic', 'Cloudy', 'Misty', 'Stormy', 'Acid', 'Hellish'],
      Earth: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      Mars: ['Areius', 'Martius', 'Olympius', 'Phoenicus', 'Amazonis', 'Elysium', 'Arcadia', 'Acidalia', 'Chryse', 'Xanthe', 'Sabaea', 'Noachis', 'Hellas', 'Argyre', 'Tharsis', 'Valles', 'Mariner', 'Viking', 'Pathfinder', 'Spirit', 'Phoenix', 'Curiosity', 'Persever', 'Ingenuity'],
      Jupiter: Array.from({length: 48}, (_, i) => `Jov-${i + 1}`),
      Saturn: Array.from({length: 60}, (_, i) => `Sat-${i + 1}`),
      Uranus: Array.from({length: 84}, (_, i) => `Ura-${i + 1}`),
      Neptune: Array.from({length: 165}, (_, i) => `Nep-${i + 1}`)
    };

    const names = monthNames[planetName] || monthNames.Earth;
    return names[Math.min(month - 1, names.length - 1)] || `Month ${month}`;
  }

  /**
   * Calculates the time difference between two planets
   */
  static calculateTimeDifference(earthTime: Date, fromPlanet: string, toPlanet: string, fromTimeZone: string, toTimeZone: string): {
    fromPlanetaryTime: PlanetaryDateTime;
    toPlanetaryTime: PlanetaryDateTime;
    timeDifferenceDescription: string;
  } {
    const fromTime = this.earthToPlanetary(earthTime, fromPlanet, fromTimeZone);
    const toTime = this.earthToPlanetary(earthTime, toPlanet, toTimeZone);

    // Calculate meaningful time difference description
    const fromPlanetData = PLANETS[fromPlanet];
    const toPlanetData = PLANETS[toPlanet];
    
    let description = `When it's ${this.formatPlanetaryDateTime(fromTime, 'time')} on ${fromPlanet}, `;
    description += `it's ${this.formatPlanetaryDateTime(toTime, 'time')} on ${toPlanet}`;

    return {
      fromPlanetaryTime: fromTime,
      toPlanetaryTime: toTime,
      timeDifferenceDescription: description
    };
  }

  /**
   * Gets current planetary time
   */
  static getCurrentPlanetaryTime(planetName: string, timeZone: string): PlanetaryDateTime {
    return this.earthToPlanetary(new Date(), planetName, timeZone);
  }

  /**
   * Calculate best chat time in planetary datetime (using user's planetary time system)
   */
  static calculateBestChatTimePlanetary(
    userProfile: { planet: string; timeZone: string; sleepSchedule: any },
    matchProfile: { planet: string; timeZone: string; sleepSchedule: any }
  ): {
    userPlanetaryTime: PlanetaryDateTime;
    matchPlanetaryTime: PlanetaryDateTime;
    description: string;
    isOptimalTime: boolean;
    earliestOptimalTime: string;
  } {
    const now = new Date();
    const userPlanetData = PLANETS[userProfile.planet];
    
    // Find the next optimal time when both are awake (within next 2 planetary days)
    let bestEarthTime = now;
    let found = false;
    
    for (let userPlanetaryHours = 0.5; userPlanetaryHours <= 48; userPlanetaryHours += 0.5) {
      const earthHoursFromNow = userPlanetaryHours / (24 / userPlanetData.dayLengthEarthHours);
      const testEarthTime = new Date(now.getTime() + (earthHoursFromNow * 60 * 60 * 1000));
      
      // Check if user is awake at this time (in their planetary hours)
      const userCycleDuration = userProfile.sleepSchedule.sleepDurationHours + userProfile.sleepSchedule.awakeDurationHours;
      const userCyclePosition = (userProfile.sleepSchedule.hoursUntilSleep + userPlanetaryHours) % userCycleDuration;
      const userAwake = userProfile.sleepSchedule.currentPhase === 'awake' 
        ? userCyclePosition < userProfile.sleepSchedule.awakeDurationHours
        : userCyclePosition >= userProfile.sleepSchedule.sleepDurationHours;
      
      // Check if match is awake at this time (in their planetary hours)
      const matchPlanetData = PLANETS[matchProfile.planet];
      const matchPlanetaryHours = earthHoursFromNow * (24 / matchPlanetData.dayLengthEarthHours);
      const matchCycleDuration = matchProfile.sleepSchedule.sleepDurationHours + matchProfile.sleepSchedule.awakeDurationHours;
      const matchCyclePosition = (matchProfile.sleepSchedule.hoursUntilSleep + matchPlanetaryHours) % matchCycleDuration;
      const matchAwake = matchProfile.sleepSchedule.currentPhase === 'awake'
        ? matchCyclePosition < matchProfile.sleepSchedule.awakeDurationHours
        : matchCyclePosition >= matchProfile.sleepSchedule.sleepDurationHours;
      
      if (userAwake && matchAwake) {
        bestEarthTime = testEarthTime;
        found = true;
        break;
      }
    }
    
    // If no optimal time found, use a time 2 user planetary hours from now
    if (!found) {
      const fallbackHours = 2 / (24 / userPlanetData.dayLengthEarthHours);
      bestEarthTime = new Date(now.getTime() + (fallbackHours * 60 * 60 * 1000));
    }
    
    const userOptimalTime = this.earthToPlanetary(bestEarthTime, userProfile.planet, userProfile.timeZone);
    const matchOptimalTime = this.earthToPlanetary(bestEarthTime, matchProfile.planet, matchProfile.timeZone);
    
    const description = `Next optimal connection: ${this.formatPlanetaryDateTime(userOptimalTime, 'time')} your ${userProfile.planet} time`;
    const earliestOptimalTime = this.formatPlanetaryDateTime(userOptimalTime, 'full');
    
    return {
      userPlanetaryTime: userOptimalTime,
      matchPlanetaryTime: matchOptimalTime,
      description,
      isOptimalTime: found,
      earliestOptimalTime
    };
  }
}

export default PlanetaryTimeSystem;