/**
 * Google Form Timer Add-on
 * Simple, readable timer for Google Forms quizzes and exams
 */

// Configuration
const WARNING_PERCENTAGE = 0.1; // Show warning when 10% of time remains

// Storage keys
const STORAGE = {
  TIME_LIMIT: 'timeLimit',
  START_TIME: 'startTime',
  IS_RUNNING: 'isRunning',
  TIMER_ID: 'timerId'
};

// Get current form instance
function getForm() {
  return FormsApp.getActiveForm();
}

// Get properties service
function getProperties() {
  return ScriptPropertiesService.getProperties();
}

// Format seconds to MM:SS
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Update form description with timer
function updateTimerDisplay(timeText) {
  const form = getForm();
  const desc = form.getDescription() || '';
  
  if (desc.includes('⏱ Time:')) {
    form.setDescription(desc.replace(/⏱ Time: [\d:]+/, `⏱ Time: ${timeText}`));
  } else {
    form.setDescription(`${desc}\n\n⏱ Time: ${timeText}`);
  }
}

// Remove timer from description
function clearTimerDisplay() {
  const form = getForm();
  const desc = form.getDescription() || '';
  form.setDescription(desc.replace(/\s*⏱ Time: [\d:]+/, '').trim());
}

// Start the timer
function startTimer() {
  const props = getProperties();
  
  if (!props[STORAGE.TIME_LIMIT]) {
    FormApp.getUi().alert('⚠️ Set time limit first');
    return;
  }
  
  if (props[STORAGE.IS_RUNNING] === 'true') {
    FormApp.getUi().alert('⚠️ Timer already running');
    return;
  }
  
  props[STORAGE.IS_RUNNING] = true;
  props[STORAGE.START_TIME] = new Date().getTime();
  
  let remaining = parseInt(props[STORAGE.TIME_LIMIT]) * 60;
  
  const timerId = setInterval(() => {
    const currentProps = getProperties();
    
    if (currentProps[STORAGE.IS_RUNNING] !== 'true') {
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
    
    const limit = parseInt(currentProps[STORAGE.TIME_LIMIT]);
    if (remaining <= limit * WARNING_PERCENTAGE * 60) {
      FormApp.getUi().alert('⚠️ Warning', 'Time running out!', FormApp.getUi().ButtonSet.OK);
    }
  }, 1000);
  
  props[STORAGE.TIMER_ID] = timerId;
}

// Pause the timer
function pauseTimer() {
  const props = getProperties();
  
  if (props[STORAGE.IS_RUNNING] !== 'true') {
    FormApp.getUi().alert('⚠️ Timer not running');
    return;
  }
  
  clearInterval(props[STORAGE.TIMER_ID]);
  props[STORAGE.IS_RUNNING] = false;
  FormApp.getUi().alert('⏸ Timer paused');
}

// Set time limit
function setTimeLimit() {
  const response = FormApp.getUi().prompt(
    'Set Time Limit',
    'Enter minutes (1-1440):',
    FormApp.getUi().ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() !== FormApp.getUi().Button.OK) return;
  
  const minutes = parseInt(response.getResponseText());
  
  if (!minutes || minutes < 1 || minutes > 1440) {
    FormApp.getUi().alert('❌ Enter valid minutes (1-1440)');
    return;
  }
  
  resetTimer();
  
  const props = getProperties();
  props[STORAGE.TIME_LIMIT] = minutes;
  props[STORAGE.IS_RUNNING] = false;
  
  updateTimerDisplay(formatTime(minutes * 60));
  FormApp.getUi().alert(`✅ Time limit set to ${minutes} minutes`);
}

// Reset/clear timer
function resetTimer() {
  const props = getProperties();
  
  if (props[STORAGE.TIMER_ID]) {
    clearInterval(props[STORAGE.TIMER_ID]);
  }
  
  props[STORAGE.TIME_LIMIT] = null;
  props[STORAGE.START_TIME] = null;
  props[STORAGE.IS_RUNNING] = false;
  props[STORAGE.TIMER_ID] = null;
  
  clearTimerDisplay();
  
  const form = getForm();
  if (!form.isAcceptingResponses()) {
    form.setAcceptingResponses(true);
  }
  
  FormApp.getUi().alert('🔄 Timer reset');
}

// Finish timer - close form
function finishTimer() {
  const props = getProperties();
  props[STORAGE.IS_RUNNING] = false;
  
  updateTimerDisplay('00:00');
  clearTimerDisplay();
  
  const form = getForm();
  form.setAcceptingResponses(false);
  form.setDescription(`${form.getDescription()}\n\n⏰ Form closed - Time expired`);
  
  FormApp.getUi().alert('⏰ Time expired - Form closed');
}

// View timer status
function viewStatus() {
  const props = getProperties();
  
  let status = '📊 Timer Status\n';
  status += '==============\n';
  status += `Time Limit: ${props[STORAGE.TIME_LIMIT] || 'Not set'} minutes\n`;
  status += `Status: ${props[STORAGE.IS_RUNNING] === 'true' ? 'Running' : 'Not running'}\n`;
  
  FormApp.getUi().alert('Timer Status', status, FormApp.getUi().ButtonSet.OK);
}

// Create menu on open
function onOpen() {
  FormApp.getUi()
    .createMenu('⏱ Timer')
    .addItem('Set Time Limit', 'setTimeLimit')
    .addItem('Start Timer', 'startTimer')
    .addItem('Pause Timer', 'pauseTimer')
    .addItem('Reset Timer', 'resetTimer')
    .addItem('View Status', 'viewStatus')
    .addToUi();
}
