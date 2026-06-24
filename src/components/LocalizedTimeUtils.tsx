import { UserProfile } from '../App';
import { PlanetaryTimeSystem, PLANETARY_DATA } from './PlanetaryTimeSystem';

export interface LocalizedTimeInfo {
  currentLocalTime: string;
  bestChatTime: string;
  syncAvailableIn: string;
  isCurrentlyAvailable: boolean;
}

export class LocalizedTimeUtils {
  
  /**
   * Gets the user's browser language/locale
   */
  static getUserLocale(): string {
    return navigator.language || 'en-US';
  }

  /**
   * Formats time in the user's locale
   */
  static formatTimeInUserLanguage(time: Date, locale?: string): string {
    const userLocale = locale || this.getUserLocale();
    
    return time.toLocaleTimeString(userLocale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }

  /**
   * Formats a time range in the user's language
   */
  static formatTimeRangeInUserLanguage(startTime: string, endTime: string, locale?: string): string {
    const userLocale = locale || this.getUserLocale();
    
    try {
      // Parse the time strings (assuming format like "14:00")
      const today = new Date();
      const [startHour, startMin] = startTime.split(':').map(Number);
      const [endHour, endMin] = endTime.split(':').map(Number);
      
      const start = new Date(today);
      start.setHours(startHour, startMin, 0, 0);
      
      const end = new Date(today);
      end.setHours(endHour, endMin, 0, 0);
      
      const startFormatted = start.toLocaleTimeString(userLocale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      
      const endFormatted = end.toLocaleTimeString(userLocale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      
      return `${startFormatted} - ${endFormatted}`;
    } catch (error) {
      // Fallback to original format if parsing fails
      return `${startTime} - ${endTime}`;
    }
  }

  /**
   * Calculate when the user will be available for sync based on their sleep schedule
   */
  static calculateSyncAvailability(profile: UserProfile): {
    availableIn: number; // hours until available
    availableInText: string; // formatted text like "3h 45m"
    isCurrentlyAvailable: boolean;
  } {
    const sleepSchedule = profile.sleepSchedule;
    
    if (sleepSchedule.currentPhase === 'awake') {
      return {
        availableIn: 0,
        availableInText: "now",
        isCurrentlyAvailable: true
      };
    }
    
    // Currently sleeping, calculate when they'll wake up
    const hoursUntilWake = sleepSchedule.hoursUntilSleep; // This represents time until next phase change
    
    if (hoursUntilWake < 1) {
      return {
        availableIn: 0,
        availableInText: "now",
        isCurrentlyAvailable: true
      };
    }
    
    const hours = Math.floor(hoursUntilWake);
    const minutes = Math.round((hoursUntilWake - hours) * 60);
    
    let availableInText = "";
    if (hours > 0) {
      availableInText += `${hours}h`;
      if (minutes > 0) {
        availableInText += ` ${minutes}m`;
      }
    } else {
      availableInText = `${minutes}m`;
    }
    
    return {
      availableIn: hoursUntilWake,
      availableInText,
      isCurrentlyAvailable: false
    };
  }

  /**
   * Get current time in the profile's local timezone, formatted in user's language
   */
  static getCurrentLocalTimeFormatted(profile: UserProfile, locale?: string): string {
    const userLocale = locale || this.getUserLocale();
    
    try {
      // Get current planetary time
      const planetaryTime = PlanetaryTimeSystem.calculatePlanetaryDateTime(
        profile.planet, 
        profile.timeZone, 
        new Date()
      );
      
      // Create a Date object for the local time
      const localTime = new Date();
      localTime.setHours(planetaryTime.planetHour, planetaryTime.planetMinute, 0, 0);
      
      return localTime.toLocaleTimeString(userLocale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (error) {
      // Fallback to profile's stored local time
      return profile.localTime;
    }
  }

  /**
   * Get comprehensive localized time info for a profile
   */
  static getLocalizedTimeInfo(profile: UserProfile, locale?: string): LocalizedTimeInfo {
    const userLocale = locale || this.getUserLocale();
    
    // Parse best chat time range
    const bestChatTimeFormatted = profile.bestChatTime.includes(' - ') 
      ? (() => {
          const [start, end] = profile.bestChatTime.split(' - ');
          return this.formatTimeRangeInUserLanguage(start, end, userLocale);
        })()
      : profile.bestChatTime;
    
    // Get current local time
    const currentLocalTime = this.getCurrentLocalTimeFormatted(profile, userLocale);
    
    // Calculate sync availability
    const syncInfo = this.calculateSyncAvailability(profile);
    
    return {
      currentLocalTime,
      bestChatTime: bestChatTimeFormatted,
      syncAvailableIn: syncInfo.isCurrentlyAvailable ? "Available now" : `Sync available in ${syncInfo.availableInText}`,
      isCurrentlyAvailable: syncInfo.isCurrentlyAvailable
    };
  }

  /**
   * Get localized time display text for profile cards
   */
  static getTimeDisplayText(profile: UserProfile, locale?: string): {
    localTimeText: string;
    bestChatTimeText: string;
    syncStatusText: string;
    syncStatusColor: string;
  } {
    const info = this.getLocalizedTimeInfo(profile, locale);
    
    return {
      localTimeText: `Local time: ${info.currentLocalTime}`,
      bestChatTimeText: `Best time to chat: ${info.bestChatTime}`,
      syncStatusText: info.syncAvailableIn,
      syncStatusColor: info.isCurrentlyAvailable ? 'text-green-400' : 'text-orange-400'
    };
  }
}