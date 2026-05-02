/**
 * Timer State Management
 * Handles timer state and operations
 */

/**
 * Start the countdown timer
 */
function startTimer() {
  const props = getProperties();
  
  if (!props[Config.STORAGE.TIME_LIMIT]) {
    showAlert('⚠️ Set Time Limit First', 'Please set a time limit before starting.');
    return;
  }
  
  if (props[Config.STORAGE.IS_RUNNING] === 'true') {
    showAlert('⚠️ Already Running', 'Timer is already running.');
    return;
  }
  
  props[Config.STORAGE.IS_RUNNING] = 'true';
  props[Config.STORAGE.START_TIME] = new Date().getTime();
  
  let remaining = parseInt(props[Config.STORAGE.TIME_LIMIT]) * 60;
  
  const timerId = setInterval(() => {
    const currentProps = getProperties();
    
    if (currentProps[Config.STORAGE.IS_RUNNING] !== 'true') {
      clearInterval(timerId);
      return;
    }
    
    remaining--;
    
    if (remaining <= 0) {
      clearInterval(timerId);
      finishTimer();
      return;
    }
    
    updateTimerDisplay(formatTime(remaining));
    
    const limit = parseInt(currentProps[Config.STORAGE.TIME_LIMIT]);
    if (remaining <= limit * Config.WARNING_PERCENTAGE * 60) {
      FormApp.getUi().alert('⚠️ Warning', 'Time is running out!', FormApp.getUi().ButtonSet.OK);
    }
  }, Config.UPDATE_INTERVAL);
  
  props[Config.STORAGE.TIMER_ID] = timerId;
}

/**
 * Pause the running timer
 */
function pauseTimer() {
  const props = getProperties();
  
  if (props[Config.STORAGE.IS_RUNNING] !== 'true') {
    showAlert('⚠️ Not Running', 'Timer is not currently running.');
    return;
  }
  
  clearInterval(props[Config.STORAGE.TIMER_ID]);
  props[Config.STORAGE.IS_RUNNING] = 'false';
  showAlert('⏸ Paused', 'Timer has been paused.');
}

/**
 * Resume a paused timer
 */
function resumeTimer() {
  const props = getProperties();
  
  if (props[Config.STORAGE.IS_RUNNING] === 'true') {
    showAlert('⚠️ Already Running', 'Timer is already running.');
    return;
  }
  
  if (!props[Config.STORAGE.START_TIME]) {
    showAlert('⚠️ No Previous Session', 'Start a new timer first.');
    return;
  }
  
  props[Config.STORAGE.IS_RUNNING] = 'true';
  
  const timerId = setInterval(() => {
    const currentProps = getProperties();
    
    if (currentProps[Config.STORAGE.IS_RUNNING] !== 'true') {
      clearInterval(timerId);
      return;
    }
    
    const elapsed = (new Date().getTime() - parseInt(props[Config.STORAGE.START_TIME])) / 1000;
    const totalSeconds = parseInt(props[Config.STORAGE.TIME_LIMIT]) * 60;
    const remaining = totalSeconds - Math.floor(elapsed);
    
    if (remaining <= 0) {
      clearInterval(timerId);
      finishTimer();
      return;
    }
    
    updateTimerDisplay(formatTime(remaining));
    
    const limit = parseInt(currentProps[Config.STORAGE.TIME_LIMIT]);
    if (remaining <= limit * Config.WARNING_PERCENTAGE * 60) {
      FormApp.getUi().alert('⚠️ Warning', 'Time is running out!', FormApp.getUi().ButtonSet.OK);
    }
  }, Config.UPDATE_INTERVAL);
  
  props[Config.STORAGE.TIMER_ID] = timerId;
}
