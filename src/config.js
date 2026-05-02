/**
 * Timer Configuration
 * Centralized settings for Google Form Timer Add-on
 */
const Config = {
  // Storage keys
  STORAGE: {
    TIME_LIMIT: 'timeLimit',
    START_TIME: 'startTime',
    IS_RUNNING: 'isRunning',
    TIMER_ID: 'timerId'
  },
  
  // Warning threshold (percentage of total time)
  WARNING_PERCENTAGE: 0.1,
  
  // Timer update interval in milliseconds
  UPDATE_INTERVAL: 1000,
  
  // Time limits
  MIN_MINUTES: 1,
  MAX_MINUTES: 1440
};
